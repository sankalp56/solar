package com.solar.controller;

import com.solar.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/overview")
    public Map<String, Object> overview() { return dashboardService.systemOverview(); }

    @GetMapping("/series")
    public Map<String, Object> series(@RequestParam(defaultValue = "daily") String filter) {
        return dashboardService.series(filter);
    }
}
