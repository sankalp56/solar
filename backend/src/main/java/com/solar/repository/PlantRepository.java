package com.solar.repository;

import com.solar.entity.Plant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PlantRepository extends JpaRepository<Plant, Long> {
    List<Plant> findByOwnerId(Long ownerId);
    List<Plant> findByState(String state);
}
