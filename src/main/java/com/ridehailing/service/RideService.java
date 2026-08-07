package com.ridehailing.service;

import com.ridehailing.dto.ride.CompleteRideRequest;
import com.ridehailing.dto.ride.CreateRideRequest;
import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.entity.Driver;
import com.ridehailing.entity.Ride;
import com.ridehailing.entity.Rider;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.enums.AppRole;
import com.ridehailing.enums.RideStatus;
import com.ridehailing.exception.BusinessException;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.mapper.ApiMapper;
import com.ridehailing.repository.DriverRepository;
import com.ridehailing.repository.RideRepository;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RideService {

    private static final EnumSet<RideStatus> RIDER_ACTIVE_RIDE_STATUSES =
            EnumSet.of(RideStatus.REQUESTED, RideStatus.ACCEPTED, RideStatus.ONGOING);

    private static final EnumSet<RideStatus> DRIVER_ACTIVE_RIDE_STATUSES =
            EnumSet.of(RideStatus.ACCEPTED, RideStatus.ONGOING);

    private final RideRepository rideRepository;
    private final DriverRepository driverRepository;
    private final RiderService riderService;
    private final DriverService driverService;
    private final PaymentService paymentService;
    private final ApiMapper apiMapper;

    @Transactional
    public RideResponse requestRide(UserAccount currentUser, CreateRideRequest request) {
        Rider rider = riderService.getCurrentRider(currentUser);
        validateRiderHasNoActiveRide(rider.getId());

        Ride ride = new Ride();
        ride.setPickupAddress(request.pickupAddress());
        ride.setDropAddress(request.dropAddress());
        ride.setPickupLatitude(request.pickupLatitude());
        ride.setPickupLongitude(request.pickupLongitude());
        ride.setDropLatitude(request.dropLatitude());
        ride.setDropLongitude(request.dropLongitude());
        ride.setVehicleType(request.vehicleType());
        ride.setEstimatedDistanceKm(request.estimatedDistanceKm());
        ride.setEstimatedDurationMinutes(request.estimatedDurationMinutes());
        ride.setStatus(RideStatus.REQUESTED);
        ride.setRequestedAt(LocalDateTime.now());
        ride.setRider(rider);

        return apiMapper.toRideResponse(rideRepository.save(ride));
    }

    public List<RideResponse> getAllRides() {
        return rideRepository.findAll().stream()
                .map(apiMapper::toRideResponse)
                .toList();
    }

    public RideResponse getRideById(Long rideId, UserAccount currentUser) {
        Ride ride = getRideEntityById(rideId);
        validateRideAccess(ride, currentUser);
        return apiMapper.toRideResponse(ride);
    }

    @Transactional
    public RideResponse acceptRide(Long rideId, UserAccount currentUser) {
        Ride ride = getRideEntityById(rideId);
        Driver driver = driverService.getCurrentDriver(currentUser);

        if (ride.getStatus() != RideStatus.REQUESTED) {
            throw new BusinessException("Only requested rides can be accepted");
        }
        if (!driver.isAvailable()) {
            throw new BusinessException("Driver must be available before accepting a ride");
        }
        if (rideRepository.existsByDriverIdAndStatusIn(driver.getId(), DRIVER_ACTIVE_RIDE_STATUSES)) {
            throw new BusinessException("Driver is already handling another active ride");
        }
        if (driver.getVehicleType() != null
                && ride.getVehicleType() != null
                && driver.getVehicleType() != ride.getVehicleType()) {
            throw new BusinessException("Driver vehicle type does not match the requested ride type");
        }

        boolean rideIsWithinRadius = rideRepository.findNearbyRequestedRidesForDriver(driver.getId()).stream()
                .anyMatch(candidate -> candidate.getId().equals(rideId));
        if (!rideIsWithinRadius) {
            throw new BusinessException("Ride is outside the driver's service radius");
        }

        ride.setDriver(driver);
        ride.setStatus(RideStatus.ACCEPTED);
        ride.setAcceptedAt(LocalDateTime.now());

        driver.setAvailable(false);
        driverRepository.save(driver);

        return apiMapper.toRideResponse(rideRepository.save(ride));
    }

    @Transactional
    public RideResponse startRide(Long rideId, UserAccount currentUser) {
        Ride ride = getRideEntityById(rideId);
        Driver driver = driverService.getCurrentDriver(currentUser);

        validateAssignedDriver(ride, driver);
        if (ride.getStatus() != RideStatus.ACCEPTED) {
            throw new BusinessException("Ride must be ACCEPTED before starting");
        }

        ride.setStatus(RideStatus.ONGOING);
        ride.setStartedAt(LocalDateTime.now());
        return apiMapper.toRideResponse(rideRepository.save(ride));
    }

    @Transactional
    public RideResponse completeRide(Long rideId, UserAccount currentUser, CompleteRideRequest request) {
        Ride ride = getRideEntityById(rideId);
        Driver driver = driverService.getCurrentDriver(currentUser);

        validateAssignedDriver(ride, driver);
        if (ride.getStatus() != RideStatus.ONGOING) {
            throw new BusinessException("Ride must be ONGOING before completion");
        }

        ride.setActualDistanceKm(request.actualDistanceKm());
        ride.setActualDurationMinutes(request.actualDurationMinutes());
        ride.setFinalFare(paymentService.calculateFare(request.actualDistanceKm(), request.actualDurationMinutes()));
        ride.setStatus(RideStatus.COMPLETED);
        ride.setCompletedAt(LocalDateTime.now());

        paymentService.createPaymentForRide(ride, request.paymentMethod(), ride.getFinalFare());

        driver.setAvailable(true);
        driverRepository.save(driver);

        return apiMapper.toRideResponse(rideRepository.save(ride));
    }

    @Transactional
    public RideResponse cancelRide(Long rideId, UserAccount currentUser) {
        Ride ride = getRideEntityById(rideId);
        Rider rider = riderService.getCurrentRider(currentUser);

        if (!ride.getRider().getId().equals(rider.getId())) {
            throw new AccessDeniedException("You can cancel only your own rides");
        }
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
            ride.getDriver().setAvailable(true);
            driverRepository.save(ride.getDriver());
        }

        ride.setStatus(RideStatus.CANCELLED);
        ride.setCancelledAt(LocalDateTime.now());
        return apiMapper.toRideResponse(rideRepository.save(ride));
    }

    private Ride getRideEntityById(Long rideId) {
        return rideRepository.findById(rideId)
                .orElseThrow(() -> new ResourceNotFoundException("Ride not found with id: " + rideId));
    }

    private void validateAssignedDriver(Ride ride, Driver driver) {
        if (ride.getDriver() == null || !ride.getDriver().getId().equals(driver.getId())) {
            throw new AccessDeniedException("Only the assigned driver can update this ride");
        }
    }

    private void validateRiderHasNoActiveRide(Long riderId) {
        if (rideRepository.existsByRiderIdAndStatusIn(riderId, RIDER_ACTIVE_RIDE_STATUSES)) {
            throw new BusinessException("Rider already has an active ride");
        }
    }

    private void validateRideAccess(Ride ride, UserAccount currentUser) {
        if (currentUser.getRole() == AppRole.ROLE_ADMIN) {
            return;
        }

        boolean allowed = switch (currentUser.getRole()) {
            case ROLE_RIDER -> ride.getRider().getUser().getId().equals(currentUser.getId());
            case ROLE_DRIVER -> ride.getDriver() != null
                    && ride.getDriver().getUser().getId().equals(currentUser.getId());
            default -> false;
        };

        if (!allowed) {
            throw new AccessDeniedException("You do not have access to this ride");
        }
    }
}
