package com.solar.config;

import com.solar.entity.*;
import com.solar.repository.*;
import com.solar.service.FaultDetectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PlantRepository plantRepository;
    private final PanelRepository panelRepository;
    private final FaultDetectionService faultService;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin   = userRepository.save(User.builder().name("Admin").email("admin@solar.com").password("admin").role(Role.ADMIN).state("ALL").build());
        User mgr     = userRepository.save(User.builder().name("Maya Manager").email("manager@solar.com").password("manager").role(Role.MANAGER).state("CA").build());
        User tech    = userRepository.save(User.builder().name("Tom Tech").email("tech@solar.com").password("tech").role(Role.TECHNICIAN).state("CA").build());
        User owner   = userRepository.save(User.builder().name("Olivia Owner").email("owner@solar.com").password("owner").role(Role.PLANT_OWNER).state("CA").build());

        Plant plant = plantRepository.save(Plant.builder()
                .name("Sunrise Array #1").location("Bakersfield, CA").state("CA")
                .ownerId(owner.getUserId()).expectedPower(5000.0).build());

        // 4x4 grid of panels with assorted health
        for (int r = 0; r < 4; r++) {
            for (int c = 0; c < 4; c++) {
                Panel p = Panel.builder()
                        .plantId(plant.getPlantId())
                        .voltage(40.0).current(8.0).power(310.0)
                        .expectedPower(320.0)
                        .efficiency(0.96).baselineEfficiency(0.98)
                        .temperature(45.0)
                        .status(PanelStatus.NORMAL)
                        .totalEnergy(120.0).currentState(1.0)
                        .lastMaintenance(LocalDateTime.now().minusDays(5))
                        .lastCleaning(LocalDateTime.now().minusDays(7))
                        .rowPosition(r).columnPosition(c)
                        .build();
                if (r == 0 && c == 0) { p.setPower(0.0); p.setVoltage(40.0); }     // hardware damage
                if (r == 1 && c == 2) { p.setVoltage(0.0); p.setPower(0.0); }      // electrical
                if (r == 2 && c == 1) { p.setEfficiency(0.70); }                   // cleaning
                if (r == 3 && c == 3) { p.setTemperature(82.0); }                  // critical
                panelRepository.save(p);
            }
        }
        faultService.scanAll();
    }
}
