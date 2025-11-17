package com.microservice.energy_system.controller;

import com.microservice.energy_system.dto.AssignDeviceRequest;
import com.microservice.energy_system.dto.CreateDeviceRequest;
import com.microservice.energy_system.dto.DeviceDTO;
import com.microservice.energy_system.dto.UpdateDeviceRequest;
import com.microservice.energy_system.service.DeviceService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/devices")
@Tag(name = "Device Management", description = "CRUD operations for device management")
public class DeviceController {
    private final DeviceService deviceService;

    public DeviceController(DeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @GetMapping
    @Operation(summary = "Get all devices", description = "Retrieve a list of all devices")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved devices")
    public ResponseEntity<List<DeviceDTO>> getAllDevices() {
        return ResponseEntity.ok(deviceService.getAllDevices());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get device by ID", description = "Retrieve a specific device by its ID")
    @ApiResponse(responseCode = "200", description = "Device found")
    @ApiResponse(responseCode = "404", description = "Device not found")
    public ResponseEntity<DeviceDTO> getDeviceById(
            @Parameter(description = "Device ID") @PathVariable Long id) {
        return ResponseEntity.ok(deviceService.getDeviceById(id));
    }

    @GetMapping("/user/{userId}")
    @Operation(summary = "Get devices by user", description = "Retrieve all devices assigned to a specific user")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved devices")
    public ResponseEntity<List<DeviceDTO>> getDevicesByUserId(
            @Parameter(description = "User ID") @PathVariable Long userId) {
        return ResponseEntity.ok(deviceService.getDevicesByUserId(userId));
    }

    @PostMapping
    @Operation(summary = "Create new device", description = "Create a new energy metering device")
    @ApiResponse(responseCode = "201", description = "Device created successfully")
    public ResponseEntity<DeviceDTO> createDevice(@Valid @RequestBody CreateDeviceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(deviceService.createDevice(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update device", description = "Update an existing device's information")
    @ApiResponse(responseCode = "200", description = "Device updated successfully")
    @ApiResponse(responseCode = "404", description = "Device not found")
    public ResponseEntity<DeviceDTO> updateDevice(
            @Parameter(description = "Device ID") @PathVariable Long id,
            @Valid @RequestBody UpdateDeviceRequest request) {
        return ResponseEntity.ok(deviceService.updateDevice(id, request));
    }

    @PutMapping("/{id}/assign")
    @Operation(summary = "Assign device to user", description = "Assign a device to a specific user")
    @ApiResponse(responseCode = "200", description = "Device assigned successfully")
    @ApiResponse(responseCode = "404", description = "Device not found")
    public ResponseEntity<DeviceDTO> assignDevice(
            @Parameter(description = "Device ID") @PathVariable Long id,
            @Valid @RequestBody AssignDeviceRequest request) {
        return ResponseEntity.ok(deviceService.assignDeviceToUser(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete device", description = "Delete a device by its ID")
    @ApiResponse(responseCode = "204", description = "Device deleted successfully")
    @ApiResponse(responseCode = "404", description = "Device not found")
    public ResponseEntity<Void> deleteDevice(
            @Parameter(description = "Device ID") @PathVariable Long id) {
        deviceService.deleteDevice(id);
        return ResponseEntity.noContent().build();
    }
}
