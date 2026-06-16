package com.solar.service;

import com.solar.entity.*;
import com.solar.repository.PanelRepository;
import com.solar.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;

/**
 * Evaluates panels against fault rules and auto-creates tickets.
 *
 * Rules:
 *  - ELECTRICAL_FAULT:   voltage == 0 OR current == 0 OR power < 40% of expected
 *  - HARDWARE_DAMAGE:    power == 0 but voltage > 0
 *  - CLEANING_REQUIRED:  efficiency drop > 15% from baseline OR last cleaning > 15 days ago
 *  - CRITICAL_EMERGENCY: entire plant total power == 0 OR any panel temperature > 75°C
 */
@Service
@RequiredArgsConstructor
public class FaultDetectionService {

    private final PanelRepository panelRepository;
    private final TicketRepository ticketRepository;

    /** Runs every 60 seconds. */
    @Scheduled(fixedDelay = 60_000)
    public void scanAll() {
        Map<Long, List<Panel>> byPlant = new HashMap<>();
        panelRepository.findAll().forEach(p ->
            byPlant.computeIfAbsent(p.getPlantId(), k -> new ArrayList<>()).add(p));

        byPlant.forEach(this::evaluatePlant);
    }

    public void evaluatePlant(Long plantId, List<Panel> panels) {
        double totalPower = panels.stream()
            .mapToDouble(p -> p.getPower() == null ? 0.0 : p.getPower())
            .sum();
        boolean plantDown = totalPower == 0.0 && !panels.isEmpty();

        for (Panel panel : panels) {
            TicketType detected = detect(panel, plantDown);
            if (detected != null) {
                panel.setStatus(detected == TicketType.CLEANING_REQUIRED
                        ? PanelStatus.WARNING : PanelStatus.FAULT);
                panel.setFaultType(detected);
                createTicketIfMissing(panel, detected);
            } else {
                panel.setStatus(PanelStatus.NORMAL);
                panel.setFaultType(null);
            }
            panelRepository.save(panel);
        }
    }

    public TicketType detect(Panel p, boolean plantDown) {
        Double v = nz(p.getVoltage());
        Double i = nz(p.getCurrent());
        Double pw = nz(p.getPower());
        Double exp = nz(p.getExpectedPower());
        Double temp = nz(p.getTemperature());

        if (plantDown || temp > 75.0) return TicketType.CRITICAL_EMERGENCY;
        if (pw == 0 && v > 0)         return TicketType.HARDWARE_DAMAGE;
        if (v == 0 || i == 0 || (exp > 0 && pw < 0.40 * exp)) return TicketType.ELECTRICAL_FAULT;

        double baseline = p.getBaselineEfficiency() == null ? 0 : p.getBaselineEfficiency();
        double eff = p.getEfficiency() == null ? 0 : p.getEfficiency();
        boolean effDrop = baseline > 0 && (baseline - eff) > 0.15;

        boolean dirty = false;
        if (p.getLastCleaning() != null) {
            dirty = Duration.between(p.getLastCleaning(), LocalDateTime.now()).toDays() > 15;
        }
        if (effDrop || dirty) return TicketType.CLEANING_REQUIRED;
        return null;
    }

    private void createTicketIfMissing(Panel panel, TicketType type) {
        var existing = ticketRepository.findFirstByPanelIdAndTypeAndStatusNot(
                panel.getPanelId(), type, TicketStatus.COMPLETED);
        if (existing.isPresent()) return;

        Ticket t = Ticket.builder()
                .panelId(panel.getPanelId())
                .plantId(panel.getPlantId())
                .type(type)
                .status(TicketStatus.PENDING)
                .createdDate(LocalDateTime.now())
                .description("Auto-generated " + type.name() + " ticket for panel " + panel.getPanelId())
                .build();
        ticketRepository.save(t);
    }

    private static double nz(Double d) { return d == null ? 0.0 : d; }
}
