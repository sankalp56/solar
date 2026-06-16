package com.solar.controller;

import com.solar.entity.Panel;
import com.solar.entity.PanelStatus;
import com.solar.entity.Ticket;
import com.solar.entity.TicketStatus;
import com.solar.repository.PanelRepository;
import com.solar.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketRepository ticketRepository;
    private final PanelRepository panelRepository;

    @GetMapping
    public List<Ticket> all() { return ticketRepository.findAll(); }

    @GetMapping("/plant/{plantId}")
    public List<Ticket> byPlant(@PathVariable Long plantId) { return ticketRepository.findByPlantId(plantId); }

    @GetMapping("/technician/{techId}")
    public List<Ticket> byTech(@PathVariable Long techId) { return ticketRepository.findByAssignedTechnicianId(techId); }

    @PutMapping("/{id}/assign/{techId}")
    public ResponseEntity<Ticket> assign(@PathVariable Long id, @PathVariable Long techId) {
        return ticketRepository.findById(id).map(t -> {
            t.setAssignedTechnicianId(techId);
            if (t.getStatus() == TicketStatus.PENDING) t.setStatus(TicketStatus.IN_PROGRESS);
            return ResponseEntity.ok(ticketRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Ticket> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ticketRepository.findById(id).map(t -> {
            TicketStatus s = TicketStatus.valueOf(body.get("status"));
            t.setStatus(s);
            if (s == TicketStatus.COMPLETED) {
                t.setResolvedDate(LocalDateTime.now());
                if (t.getPanelId() != null) {
                    panelRepository.findById(t.getPanelId()).ifPresent(p -> {
                        p.setStatus(PanelStatus.NORMAL);
                        p.setFaultType(null);
                        if (t.getType() != null) {
                            switch (t.getType()) {
                                case ELECTRICAL_FAULT:
                                case HARDWARE_DAMAGE:
                                    p.setVoltage(40.0);
                                    p.setCurrent(8.0);
                                    p.setPower(320.0);
                                    p.setExpectedPower(320.0);
                                    break;
                                case CLEANING_REQUIRED:
                                    p.setEfficiency(p.getBaselineEfficiency() != null ? p.getBaselineEfficiency() : 0.98);
                                    p.setLastCleaning(LocalDateTime.now());
                                    break;
                                case CRITICAL_EMERGENCY:
                                    if (p.getTemperature() != null && p.getTemperature() > 75.0) {
                                        p.setTemperature(45.0);
                                    }
                                    p.setVoltage(40.0);
                                    p.setCurrent(8.0);
                                    p.setPower(320.0);
                                    p.setExpectedPower(320.0);
                                    break;
                            }
                        }
                        panelRepository.save(p);
                    });
                }
            }
            return ResponseEntity.ok(ticketRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }
}
