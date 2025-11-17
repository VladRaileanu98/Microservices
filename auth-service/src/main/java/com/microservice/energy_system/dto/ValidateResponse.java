package com.microservice.energy_system.dto;

import com.microservice.energy_system.entity.User;

import lombok.Data;

@Data
public class ValidateResponse {
    private boolean valid;
    private Long userId;
    private String username;
    private User.Role role;

    public ValidateResponse(boolean valid, Long userId, String username, User.Role role) {
        this.valid = valid;
        this.userId = userId;
        this.username = username;
        this.role = role;
    }

    public boolean isValid() {
        return valid;
    }

    public void setValid(boolean valid) {
        this.valid = valid;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public User.Role getRole() {
        return role;
    }

    public void setRole(User.Role role) {
        this.role = role;
    }
}
