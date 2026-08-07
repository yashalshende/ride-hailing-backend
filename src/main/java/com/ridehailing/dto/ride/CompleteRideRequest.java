package com.ridehailing.dto.ride;

import com.ridehailing.enums.PaymentMethod;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CompleteRideRequest(
        @NotNull @Positive Double actualDistanceKm,
        @NotNull @Min(1) Integer actualDurationMinutes,
        @NotNull PaymentMethod paymentMethod
) {
}
