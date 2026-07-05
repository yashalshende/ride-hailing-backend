package com.ridehailing.dto.ride;

import com.ridehailing.enums.PaymentMethod;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CompleteRideRequest(
        @Positive double actualDistanceKm,
        @Min(1) int actualDurationMinutes,
        @NotNull PaymentMethod paymentMethod
) {
}
