package com.ridehailing.service;

import com.ridehailing.entity.Payment;
import com.ridehailing.entity.Ride;
import com.ridehailing.enums.PaymentMethod;
import com.ridehailing.enums.PaymentStatus;
import com.ridehailing.exception.BusinessException;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.repository.PaymentRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private static final double BASE_FARE = 50.0;
    private static final double RATE_PER_KM = 12.0;
    private static final double RATE_PER_MINUTE = 2.5;

    private final PaymentRepository paymentRepository;

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found with id: " + id));
    }

    public Payment getPaymentByRideId(Long rideId) {
        return paymentRepository.findByRideId(rideId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found for ride id: " + rideId));
    }

    @Transactional
    public Payment createPaymentForRide(Ride ride, PaymentMethod paymentMethod, double finalFare) {
        if (paymentRepository.findByRideId(ride.getId()).isPresent()) {
            throw new BusinessException("Payment already exists for ride id: " + ride.getId());
        }

        Payment payment = new Payment();
        payment.setRide(ride);
        payment.setAmount(finalFare);
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentStatus(PaymentStatus.SUCCESS);
        payment.setCreatedAt(LocalDateTime.now());
        payment.setTransactionReference("PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        Payment savedPayment = paymentRepository.save(payment);
        ride.setPayment(savedPayment);
        return savedPayment;
    }

    public double calculateFare(double distanceKm, int durationMinutes) {
        double fare = BASE_FARE + (distanceKm * RATE_PER_KM) + (durationMinutes * RATE_PER_MINUTE);
        return Math.round(fare * 100.0) / 100.0;
    }
}
