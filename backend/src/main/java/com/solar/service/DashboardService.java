package com.solar.service;

import com.solar.entity.Panel;
import com.solar.repository.PanelRepository;
import com.solar.repository.PlantRepository;
import com.solar.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final PanelRepository panelRepository;
    private final PlantRepository plantRepository;
    private final TicketRepository ticketRepository;

    public Map<String, Object> systemOverview() {
        List<Panel> panels = panelRepository.findAll();
        double currentPower = panels.stream().mapToDouble(p -> n(p.getPower())).sum();
        double totalEnergy  = panels.stream().mapToDouble(p -> n(p.getTotalEnergy())).sum();

        Map<String, Object> out = new HashMap<>();
        out.put("plants", plantRepository.count());
        out.put("panels", panels.size());
        out.put("openTickets", ticketRepository.findAll().stream()
                .filter(t -> t.getStatus() != com.solar.entity.TicketStatus.COMPLETED).count());
        out.put("currentPowerW", currentPower);
        out.put("totalEnergyKWh", totalEnergy);
        return out;
    }

    /** Filter values: "daily" | "weekly" | "monthly" — returns synthetic series for now. */
    public Map<String, Object> series(String filter) {
        int points = switch (filter == null ? "daily" : filter) {
            case "weekly"  -> 7;
            case "monthly" -> 30;
            default        -> 24; // daily = 24 hours
        };
        Map<String, Object> out = new HashMap<>();
        double[] data = new double[points];
        for (int i = 0; i < points; i++) data[i] = Math.random() * 1000;
        out.put("filter", filter);
        out.put("points", points);
        out.put("data", data);
        return out;
    }

    private static double n(Double d) { return d == null ? 0 : d; }
}
