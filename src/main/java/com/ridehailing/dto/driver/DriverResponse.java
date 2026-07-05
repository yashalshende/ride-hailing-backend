package com.ridehailing.dto.driver;

public record DriverResponse(
        Long id,
        Long userId,
        String name,
        String email,
        String phone,
        String vehicleNo,
        String licenseNo,
        boolean available,
        double currentLatitude,
        double currentLongitude,
        double serviceRadiusKm
) {
}
