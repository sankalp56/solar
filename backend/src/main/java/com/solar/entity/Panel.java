package com.solar.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "panels")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Panel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long panelId;

    private Long plantId;

    private Double voltage;
    private Double current;
    private Double power;
    private Double expectedPower;
    private Double efficiency;          // 0..1
    private Double baselineEfficiency;  // for comparing drops
    private Double temperature;

    @Enumerated(EnumType.STRING)
    private PanelStatus status;

    @Enumerated(EnumType.STRING)
    private TicketType faultType; // nullable

    private LocalDateTime lastMaintenance;
    private LocalDateTime lastCleaning;

    private Double totalEnergy; // kWh
    private Double currentState;

    private Integer rowPosition;
    private Integer columnPosition;
}
