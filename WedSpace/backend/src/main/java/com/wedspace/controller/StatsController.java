package com.wedspace.controller;

import com.wedspace.model.User;
import com.wedspace.repository.BookingRepository;
import com.wedspace.repository.HallRepository;
import com.wedspace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
@RequestMapping("/api/owner/stats")
public class StatsController {

    @Autowired
    HallRepository hallRepository;

    @Autowired
    BookingRepository bookingRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getOwnerStats() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User owner = userRepository.findByUsername(username).orElse(null);

        if (owner == null) {
            return ResponseEntity.status(404).body(Map.of("message", "Owner not found"));
        }

        Map<String, Object> stats = new HashMap<>();
        long hallCount = hallRepository.findByOwner(owner).size();

        // This is a simple mock-turned-real stats.
        // In a real app, we'd query for revenue and active bookings.
        stats.put("totalRevenue", 0); // Need Booking logic for this
        stats.put("activeBookings", 0);
        stats.put("pendingInquiries", 0);
        stats.put("hallCount", hallCount);

        return ResponseEntity.ok(stats);
    }
}
