package com.ridehailing.mapper;

import com.ridehailing.dto.auth.AuthResponse;
import com.ridehailing.dto.auth.UserProfileResponse;
import com.ridehailing.dto.driver.DriverResponse;
import com.ridehailing.dto.payment.PaymentResponse;
import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.dto.ride.RiderResponse;
import com.ridehailing.entity.Driver;
import com.ridehailing.entity.Payment;
import com.ridehailing.entity.Ride;
import com.ridehailing.entity.Rider;
import com.ridehailing.entity.UserAccount;
import org.springframework.stereotype.Component;

@Component
public class ApiMapper {

    public AuthResponse toAuthResponse(UserAccount user, Long profileId, String token) {
        return new AuthResponse(
                token,
                "Bearer",
                user.getId(),
                profileId,
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }

    public RiderResponse toRiderResponse(Rider rider) {
        return new RiderResponse(
                rider.getId(),
                rider.getUser().getId(),
                rider.getUser().getName(),
                rider.getUser().getEmail(),
                rider.getUser().getPhone()
        );
    }

    public DriverResponse toDriverResponse(Driver driver) {
        return new DriverResponse(
                driver.getId(),
                driver.getUser().getId(),
                driver.getUser().getName(),
                driver.getUser().getEmail(),
                driver.getUser().getPhone(),
                driver.getVehicleNo(),
                driver.getVehicleType(),
                driver.getLicenseNo(),
                driver.isAvailable(),
                driver.getCurrentLatitude(),
                driver.getCurrentLongitude(),
                driver.getServiceRadiusKm()
        );
    }

    public UserProfileResponse toUserProfileResponse(UserAccount user, Long profileId) {
        return new UserProfileResponse(
                user.getId(),
                profileId,
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );
    }

    public RideResponse toRideResponse(Ride ride) {
        return new RideResponse(
                ride.getId(),
                ride.getStatus(),
                ride.getPickupAddress(),
                ride.getDropAddress(),
                ride.getPickupLatitude(),
                ride.getPickupLongitude(),
                ride.getDropLatitude(),
                ride.getDropLongitude(),
                ride.getVehicleType(),
                ride.getEstimatedDistanceKm(),
                ride.getEstimatedDurationMinutes(),
                ride.getActualDistanceKm(),
                ride.getActualDurationMinutes(),
                ride.getFinalFare(),
                ride.getRequestedAt(),
                ride.getAcceptedAt(),
                ride.getStartedAt(),
                ride.getCompletedAt(),
                ride.getCancelledAt(),
                ride.getRider().getId(),
                ride.getRider().getUser().getName(),
                ride.getDriver() != null ? ride.getDriver().getId() : null,
                ride.getDriver() != null ? ride.getDriver().getUser().getName() : null,
                ride.getDriver() != null ? ride.getDriver().getVehicleType() : null,
                ride.getDriver() != null ? ride.getDriver().getVehicleNo() : null,
                ride.getPayment() != null ? ride.getPayment().getId() : null
        );
    }

    public PaymentResponse toPaymentResponse(Payment payment) {
        return new PaymentResponse(
                payment.getId(),
                payment.getRide().getId(),
                payment.getAmount(),
                payment.getPaymentMethod(),
                payment.getPaymentStatus(),
                payment.getTransactionReference(),
                payment.getCreatedAt()
        );
    }
}
