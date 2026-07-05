package com.ridehailing.service;

import com.ridehailing.entity.Driver;
import com.ridehailing.entity.Ride;
import com.ridehailing.enums.PaymentMethod;
import com.ridehailing.enums.RideStatus;
import com.ridehailing.exception.BusinessException;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.repository.RideRepository;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RideService {

    private final RideRepository rideRepository;
    private final DriverService driverService;
    private final PaymentService paymentService;

    @Transactional
    public Ride requestRide(Ride ride) {
        ride.setStatus(RideStatus.REQUESTED);
        ride.setRequestedAt(LocalDateTime.now());
        return rideRepository.save(ride);
    }

    public List<Ride> getAllRides() {
        return rideRepository.findAll();
    }

    public Ride getRideById(Long id) {
        return rideRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ride not found with id: " + id));
    }

    @Transactional
    public Ride acceptRide(Long rideId, Long driverId) {
        Ride ride = getRideById(rideId);
        Driver driver = driverService.getDriverById(driverId);

        if (ride.getStatus() != RideStatus.REQUESTED) {
            throw new BusinessException("Only requested rides can be accepted");
        }

        ride.setDriver(driver);
        ride.setStatus(RideStatus.ACCEPTED);
        ride.setAcceptedAt(LocalDateTime.now());
        driverService.setAvailability(driver, false);
        return rideRepository.save(ride);
    }

    @Transactional
    public Ride startRide(Long rideId) {
        Ride ride = getRideById(rideId);

        if (ride.getStatus() != RideStatus.ACCEPTED) {
            throw new BusinessException("Ride must be ACCEPTED before starting");
        }

        ride.setStatus(RideStatus.ONGOING);
        ride.setStartedAt(LocalDateTime.now());
        return rideRepository.save(ride);
    }

    @Transactional
    public Ride completeRide(Long rideId, double actualDistanceKm, int actualDurationMinutes,
                              PaymentMethod paymentMethod) {
        Ride ride = getRideById(rideId);

        if (ride.getStatus() != RideStatus.ONGOING) {
            throw new BusinessException("Ride must be ONGOING before completion");
        }

        double fare = paymentService.calculateFare(actualDistanceKm, actualDurationMinutes);

        ride.setActualDistanceKm(actualDistanceKm);
        ride.setActualDurationMinutes(actualDurationMinutes);
        ride.setFinalFare(fare);
        ride.setStatus(RideStatus.COMPLETED);
        ride.setCompletedAt(LocalDateTime.now());

        paymentService.createPaymentForRide(ride, paymentMethod, fare);

        if (ride.getDriver() != null) {
            driverService.setAvailability(ride.getDriver(), true);
        }

        return rideRepository.save(ride);
    }

    @Transactional
    public Ride cancelRide(Long rideId) {
        Ride ride = getRideById(rideId);

        if (ride.getStatus() == RideStatus.COMPLETED) {
            throw new BusinessException("Completed rides cannot be cancelled");
        }
        if (ride.getStatus() == RideStatus.ONGOING) {
            throw new BusinessException("Ongoing rides cannot be cancelled");
        }
        if (ride.getStatus() == RideStatus.CANCELLED) {
            throw new BusinessException("Ride is already cancelled");
        }

        if (ride.getDriver() != null) {
            driverService.setAvailability(ride.getDriver(), true);
        }

        ride.setStatus(RideStatus.CANCELLED);
        ride.setCancelledAt(LocalDateTime.now());
        return rideRepository.save(ride);
    }
}
