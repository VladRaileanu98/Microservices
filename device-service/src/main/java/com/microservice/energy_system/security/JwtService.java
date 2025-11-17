package com.microservice.energy_system.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;

@Service
public class JwtService {
    private static final String SECRET = "MySecretKeyForJWTTokenGenerationAndValidation1234567890";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes());

    public Claims validateToken(String token) {
        return Jwts.parser()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public String extractRole(String token) {
        return (String) validateToken(token).get("role");
    }

    public Long extractUserId(String token) {
        return ((Number) validateToken(token).get("userId")).longValue();
    }
}