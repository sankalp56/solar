package com.solar.repository;

import com.solar.entity.Panel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PanelRepository extends JpaRepository<Panel, Long> {
    List<Panel> findByPlantId(Long plantId);
}
