package com.microservice.energy_system.dto;

import com.microservice.energy_system.entity.User;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateUserRequest {
    @NotBlank
    private String username;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String fullName;

    @NotNull
    private User.Role role;

    private String address;
    private String phoneNumber;

    // Add this field
    @NotBlank
    private String password;
}
