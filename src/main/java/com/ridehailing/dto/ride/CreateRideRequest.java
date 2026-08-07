package com.ridehailing.dto.ride;

import com.ridehailing.enums.VehicleType;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CreateRideRequest(
        @NotBlank String pickupAddress,
        @NotBlank String dropAddress,
        @NotNull
        @DecimalMin(value = "-90.0", message = "Pickup latitude must be at least -90")
        @DecimalMax(value = "90.0", message = "Pickup latitude must be at most 90") Double pickupLatitude,
        @NotNull
        @DecimalMin(value = "-180.0", message = "Pickup longitude must be at least -180")
        @DecimalMax(value = "180.0", message = "Pickup longitude must be at most 180") Double pickupLongitude,
        @NotNull
        @DecimalMin(value = "-90.0", message = "Drop latitude must be at least -90")
        @DecimalMax(value = "90.0", message = "Drop latitude must be at most 90") Double dropLatitude,
        @NotNull
        @DecimalMin(value = "-180.0", message = "Drop longitude must be at least -180")
        @DecimalMax(value = "180.0", message = "Drop longitude must be at most 180") Double dropLongitude,
        @NotNull VehicleType vehicleType,
        @NotNull @Positive Double estimatedDistanceKm,
        @NotNull @Min(1) Integer estimatedDurationMinutes
) {
}
