package com.ridehailing.dto.driver;

import com.ridehailing.enums.VehicleType;

public record DriverResponse(
        Long id,
        Long userId,
        String name,
        String email,
        String phone,
        String vehicleNo,
        VehicleType vehicleType,
        String licenseNo,
        boolean available,
        double currentLatitude,
        double currentLongitude,
        double serviceRadiusKm
) {
}
