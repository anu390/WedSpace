package com.wedspace.controller;

import com.wedspace.model.Hall;
import com.wedspace.model.User;
import com.wedspace.repository.HallRepository;
import com.wedspace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
@RequestMapping("/api/halls")
public class HallController {

    @Autowired
    HallRepository hallRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public List<Hall> getAllHalls() {
        return hallRepository.findAll();
    }

    @GetMapping("/my-halls")
    public ResponseEntity<?> getMyHalls() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User owner = userRepository.findByUsername(username).orElse(null);

        if (owner == null) {
            return ResponseEntity.status(404).body(Map.of("message", "Owner not found"));
        }

        // Assuming we add a method to HallRepository to find by owner
        return ResponseEntity.ok(hallRepository.findByOwner(owner));
    }

    @GetMapping("/search")
    public List<Hall> searchHalls(@RequestParam(required = false) String city,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Double maxPrice) {
        Hall.HallType hallType = null;
        if (type != null && !type.isEmpty()) {
            hallType = Hall.HallType.valueOf(type);
        }
        return hallRepository.searchHalls(city, state, hallType, maxPrice);
    }
}
