package com.microservice.energy_system.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AssignDeviceRequest {
    @NotNull
    private Long userId;

    public AssignDeviceRequest() {
    }

    public AssignDeviceRequest(Long userId) {
        this.userId = userId;
    }

    public @NotNull Long getUserId() {
        return userId;
    }

    public void setUserId(@NotNull Long userId) {
        this.userId = userId;
    }
}
