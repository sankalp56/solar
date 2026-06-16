package com.solar.controller;

import com.solar.entity.Role;
import com.solar.entity.User;
import com.solar.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/users")
    public List<User> all() { return userRepository.findAll(); }

    @GetMapping("/users/role/{role}")
    public List<User> byRole(@PathVariable Role role) { return userRepository.findByRole(role); }

    @PostMapping("/users")
    public User create(@RequestBody User u) { return userRepository.save(u); }

    @PutMapping("/users/{id}")
    public ResponseEntity<User> update(@PathVariable Long id, @RequestBody User u) {
        return userRepository.findById(id).map(e -> {
            u.setUserId(id);
            return ResponseEntity.ok(userRepository.save(u));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /** Simple demo login — replace with Spring Security + JWT for production. */
    @PostMapping("/auth/login")
    public ResponseEntity<User> login(@RequestBody Map<String, String> body) {
        return userRepository.findByEmail(body.get("email"))
                .filter(u -> u.getPassword().equals(body.get("password")))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(401).build());
    }
}
