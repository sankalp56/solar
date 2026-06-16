package com.solar.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "plants")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Plant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long plantId;

    private String name;
    private String location;
    private String state;
    private Long ownerId;
    private Double expectedPower; // expected total power output (W)
}
