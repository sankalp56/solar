package com.solar.controller;

import com.solar.entity.Panel;
import com.solar.repository.PanelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/panels")
@RequiredArgsConstructor
public class PanelController {

    private final PanelRepository panelRepository;

    @GetMapping
    public List<Panel> all() { return panelRepository.findAll(); }

    @GetMapping("/plant/{plantId}")
    public List<Panel> byPlant(@PathVariable Long plantId) {
        return panelRepository.findByPlantId(plantId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Panel> one(@PathVariable Long id) {
        return panelRepository.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Panel create(@RequestBody Panel p) { return panelRepository.save(p); }

    @PutMapping("/{id}")
    public ResponseEntity<Panel> update(@PathVariable Long id, @RequestBody Panel p) {
        return panelRepository.findById(id).map(existing -> {
            p.setPanelId(id);
            return ResponseEntity.ok(panelRepository.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        panelRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
