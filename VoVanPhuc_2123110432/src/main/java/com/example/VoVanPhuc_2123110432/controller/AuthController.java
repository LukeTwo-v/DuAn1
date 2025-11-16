package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.config.JwtUtil;
import com.example.VoVanPhuc_2123110432.dto.request.UserRequest;
import com.example.VoVanPhuc_2123110432.dto.response.UserResponse;
import com.example.VoVanPhuc_2123110432.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody UserRequest req) {
        return ResponseEntity.ok(userService.create(req));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserRequest req) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));

        if (!authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        var user = userService.findByEmail(req.getEmail());
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", user
        ));
    }
    
}
