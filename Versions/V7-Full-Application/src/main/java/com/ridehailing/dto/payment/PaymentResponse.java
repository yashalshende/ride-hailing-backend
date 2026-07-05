package com.ridehailing.dto.payment;

import com.ridehailing.enums.PaymentMethod;
import com.ridehailing.enums.PaymentStatus;
import java.time.LocalDateTime;

public record PaymentResponse(
        Long id,
        Long rideId,
        double amount,
        PaymentMethod paymentMethod,
        PaymentStatus paymentStatus,
        String transactionReference,
        LocalDateTime createdAt
) {
}
