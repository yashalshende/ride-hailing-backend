package com.ridehailing.dto.ride;

import com.ridehailing.enums.RideStatus;
import java.time.LocalDateTime;

public record RideResponse(
        Long id,
        RideStatus status,
        String pickupAddress,
        String dropAddress,
        double pickupLatitude,
        double pickupLongitude,
        double dropLatitude,
        double dropLongitude,
        double estimatedDistanceKm,
        int estimatedDurationMinutes,
        Double actualDistanceKm,
        Integer actualDurationMinutes,
        Double finalFare,
        LocalDateTime requestedAt,
        LocalDateTime acceptedAt,
        LocalDateTime startedAt,
        LocalDateTime completedAt,
        LocalDateTime cancelledAt,
        Long riderId,
        String riderName,
        Long driverId,
        String driverName,
        String driverVehicleNo,
        Long paymentId
) {
}
