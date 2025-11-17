package com.microservice.energy_system.service;

import com.microservice.energy_system.dto.AssignDeviceRequest;
import com.microservice.energy_system.dto.CreateDeviceRequest;
import com.microservice.energy_system.dto.DeviceDTO;
import com.microservice.energy_system.dto.UpdateDeviceRequest;
import com.microservice.energy_system.entity.Device;
import com.microservice.energy_system.repository.DeviceRepository;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DeviceService {
    private final DeviceRepository deviceRepository;

    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public List<DeviceDTO> getAllDevices() {
        return deviceRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public DeviceDTO getDeviceById(Long id) {
        Device device = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + id));
        return convertToDTO(device);
    }

    public List<DeviceDTO> getDevicesByUserId(Long userId) {
        return deviceRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public DeviceDTO createDevice(CreateDeviceRequest request) {
        Device device = new Device();
        device.setName(request.getName());
        device.setDescription(request.getDescription());
        device.setMaxConsumption(request.getMaxConsumption());
        device.setLocation(request.getLocation());
        device.setManufacturer(request.getManufacturer());
        device.setUserId(request.getUserId());

        device = deviceRepository.save(device);
        return convertToDTO(device);
    }

    @Transactional
    public DeviceDTO updateDevice(Long id, UpdateDeviceRequest request) {
        Device device = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + id));

        if (request.getName() != null) device.setName(request.getName());
        if (request.getDescription() != null) device.setDescription(request.getDescription());
        if (request.getMaxConsumption() != null) device.setMaxConsumption(request.getMaxConsumption());
        if (request.getLocation() != null) device.setLocation(request.getLocation());
        if (request.getManufacturer() != null) device.setManufacturer(request.getManufacturer());
        if (request.getUserId() != null) device.setUserId(request.getUserId());

        device = deviceRepository.save(device);
        return convertToDTO(device);
    }

    @Transactional
    public DeviceDTO assignDeviceToUser(Long deviceId, AssignDeviceRequest request) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + deviceId));

        device.setUserId(request.getUserId());
        device = deviceRepository.save(device);
        return convertToDTO(device);
    }

    @Transactional
    public void deleteDevice(Long id) {
        if (!deviceRepository.existsById(id)) {
            throw new RuntimeException("Device not found with id: " + id);
        }
        deviceRepository.deleteById(id);
    }

    private DeviceDTO convertToDTO(Device device) {
        return new DeviceDTO(
                device.getId(),
                device.getName(),
                device.getDescription(),
                device.getMaxConsumption(),
                device.getLocation(),
                device.getManufacturer(),
                device.getUserId()
        );
    }
}
