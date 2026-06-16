package com.solar.controller;

import com.solar.entity.Plant;
import com.solar.repository.PlantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plants")
@RequiredArgsConstructor
public class PlantController {

    private final PlantRepository plantRepository;

    @GetMapping
    public List<Plant> all() { return plantRepository.findAll(); }

    @GetMapping("/owner/{ownerId}")
    public List<Plant> byOwner(@PathVariable Long ownerId) { return plantRepository.findByOwnerId(ownerId); }

    @GetMapping("/state/{state}")
    public List<Plant> byState(@PathVariable String state) { return plantRepository.findByState(state); }

    @PostMapping
    public Plant create(@RequestBody Plant p) { return plantRepository.save(p); }

    @PutMapping("/{id}")
    public ResponseEntity<Plant> update(@PathVariable Long id, @RequestBody Plant p) {
        return plantRepository.findById(id).map(e -> {
            p.setPlantId(id);
            return ResponseEntity.ok(plantRepository.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        plantRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
