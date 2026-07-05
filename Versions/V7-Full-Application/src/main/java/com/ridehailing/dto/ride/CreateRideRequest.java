package com.ridehailing.dto.ride;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public record CreateRideRequest(
        @NotBlank String pickupAddress,
        @NotBlank String dropAddress,
        double pickupLatitude,
        double pickupLongitude,
        double dropLatitude,
        double dropLongitude,
        @Positive double estimatedDistanceKm,
        @Min(1) int estimatedDurationMinutes
) {
}
