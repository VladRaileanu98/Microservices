package com.microservice.energy_system.controller;

import com.microservice.energy_system.dto.*;
import com.microservice.energy_system.entity.User;
import com.microservice.energy_system.service.AuthService;
import com.microservice.energy_system.service.JwtService;

import io.jsonwebtoken.Claims;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "User authentication and authorization endpoints")
public class AuthController {
    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    @Operation(summary = "Register new user", description = "Create a new user account with username, password and role")
    @ApiResponse(responseCode = "200", description = "User registered successfully")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Authenticate user and return JWT token")
    @ApiResponse(responseCode = "200", description = "Login successful")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/validate")
    @Operation(summary = "Validate token", description = "Validate JWT token and return user information")
    @ApiResponse(responseCode = "200", description = "Token is valid")
    public ResponseEntity<ValidateResponse> validateToken(
            @Parameter(description = "JWT token to validate") @RequestHeader("Authorization") String token) {
        try {
            String jwtToken = token.replace("Bearer ", "");
            Claims claims = jwtService.validateToken(jwtToken);

            Long userId = ((Number) claims.get("userId")).longValue();
            String username = claims.getSubject();
            User.Role role = User.Role.valueOf((String) claims.get("role"));

            return ResponseEntity.ok(new ValidateResponse(true, userId, username, role));
        } catch (Exception e) {
            return ResponseEntity.ok(new ValidateResponse(false, null, null, null));
        }
    }
}
