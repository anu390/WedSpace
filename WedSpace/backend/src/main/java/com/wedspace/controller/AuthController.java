package com.wedspace.controller;

import com.wedspace.config.JwtUtils;
import com.wedspace.model.Hall;
import com.wedspace.model.User;
import com.wedspace.repository.HallRepository;
import com.wedspace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    HallRepository hallRepository;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody Map<String, String> loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.get("username"), loginRequest.get("password")));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        Map<String, String> response = new HashMap<>();
        response.put("token", jwt);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, Object> signupRequest) {
        String username = (String) signupRequest.get("username");
        String email = (String) signupRequest.get("email");
        String password = (String) signupRequest.get("password");
        String roleStr = (String) signupRequest.get("role");

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(Map.of("message", "Error: Username is already taken!"));
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(encoder.encode(password));
        user.setRole(User.Role.valueOf(roleStr));

        userRepository.save(user);

        if (user.getRole() == User.Role.OWNER) {
            Hall hall = new Hall();
            hall.setOwner(user);
            hall.setName((String) signupRequest.get("hallName"));
            hall.setCity((String) signupRequest.get("city"));
            hall.setState((String) signupRequest.get("state"));
            hall.setType(Hall.HallType.valueOf((String) signupRequest.get("hallType")));
            hall.setCapacity(Integer.parseInt(signupRequest.get("capacity").toString()));
            hall.setBasePrice(Double.parseDouble(signupRequest.get("basePrice").toString()));
            hall.setFoodRatePerPerson(Double.parseDouble(signupRequest.get("foodRatePerPerson").toString()));

            hallRepository.save(hall);
        }

        return ResponseEntity.ok(Map.of("message", "User registered successfully!"));
    }
}
