package com.microservice.energy_system.dto;

import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class UpdateDeviceRequest {
    private String name;
    private String description;

    @Positive
    private Double maxConsumption;

    private String location;
    private String manufacturer;
    private Long userId;

    public UpdateDeviceRequest() {
    }

    public UpdateDeviceRequest(String name, String description, Double maxConsumption, String location, String manufacturer, Long userId) {
        this.name = name;
        this.description = description;
        this.maxConsumption = maxConsumption;
        this.location = location;
        this.manufacturer = manufacturer;
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public @Positive Double getMaxConsumption() {
        return maxConsumption;
    }

    public void setMaxConsumption(@Positive Double maxConsumption) {
        this.maxConsumption = maxConsumption;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
