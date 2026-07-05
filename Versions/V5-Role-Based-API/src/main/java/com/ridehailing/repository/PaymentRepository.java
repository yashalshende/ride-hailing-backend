package com.ridehailing.repository;

import com.ridehailing.entity.Payment;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByRideId(Long rideId);

    List<Payment> findAllByRideRiderUserIdOrderByCreatedAtDesc(Long userId);

    List<Payment> findAllByRideDriverUserIdOrderByCreatedAtDesc(Long userId);
}
