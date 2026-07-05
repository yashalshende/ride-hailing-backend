package com.ridehailing.dto.ride;

import jakarta.validation.constraints.NotBlank;

public record CreateRideRequest(
        @NotBlank String pickupAddress,
        @NotBlank String dropAddress,
        double pickupLatitude,
        double pickupLongitude
) {
}
