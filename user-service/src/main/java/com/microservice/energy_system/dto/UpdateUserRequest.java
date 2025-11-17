package com.microservice.energy_system.dto;

import com.microservice.energy_system.entity.User;

import jakarta.validation.constraints.Email;
import lombok.Data;

@Data
public class UpdateUserRequest {
    private String username;

    @Email
    private String email;

    private String fullName;
    private User.Role role;
    private String address;
    private String phoneNumber;
}
