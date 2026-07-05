package com.ridehailing.service;

import com.ridehailing.dto.driver.DriverResponse;
import com.ridehailing.dto.driver.UpdateAvailabilityRequest;
import com.ridehailing.dto.driver.UpdateDriverLocationRequest;
import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.entity.Driver;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.enums.RideStatus;
import com.ridehailing.exception.BusinessException;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.mapper.ApiMapper;
import com.ridehailing.repository.DriverRepository;
import com.ridehailing.repository.RideRepository;
import java.util.EnumSet;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DriverService {

    private static final EnumSet<RideStatus> ACTIVE_RIDE_STATUSES =
            EnumSet.of(RideStatus.ACCEPTED, RideStatus.ONGOING);

    private final DriverRepository driverRepository;
    private final RideRepository rideRepository;
    private final ApiMapper apiMapper;

    public Driver getCurrentDriver(UserAccount currentUser) {
        return driverRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Driver profile not found for user: " + currentUser.getId()));
    }

    public Driver getDriverById(Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver not found with id: " + id));
    }

    public DriverResponse getMyProfile(UserAccount currentUser) {
        return apiMapper.toDriverResponse(getCurrentDriver(currentUser));
    }

    public List<DriverResponse> getAllDrivers() {
        return driverRepository.findAll().stream()
                .map(apiMapper::toDriverResponse)
                .toList();
    }

    public DriverResponse getDriverProfile(Long driverId) {
        return apiMapper.toDriverResponse(getDriverById(driverId));
    }

    @Transactional
    public DriverResponse updateLocation(UserAccount currentUser, UpdateDriverLocationRequest request) {
        Driver driver = getCurrentDriver(currentUser);
        driver.setCurrentLatitude(request.latitude());
        driver.setCurrentLongitude(request.longitude());
        return apiMapper.toDriverResponse(driverRepository.save(driver));
    }

    @Transactional
    public DriverResponse updateAvailability(UserAccount currentUser, UpdateAvailabilityRequest request) {
        Driver driver = getCurrentDriver(currentUser);
        if (request.available() && rideRepository.existsByDriverIdAndStatusIn(driver.getId(), ACTIVE_RIDE_STATUSES)) {
            throw new BusinessException("Driver cannot become available while handling an active ride");
        }
        driver.setAvailable(request.available());
        return apiMapper.toDriverResponse(driverRepository.save(driver));
    }

    public List<RideResponse> getNearbyRequestedRides(UserAccount currentUser) {
        Driver driver = getCurrentDriver(currentUser);
        return rideRepository.findNearbyRequestedRidesForDriver(driver.getId()).stream()
                .map(apiMapper::toRideResponse)
                .toList();
    }

    public List<RideResponse> getMyRides(UserAccount currentUser) {
        Driver driver = getCurrentDriver(currentUser);
        return rideRepository.findAllByDriverIdOrderByRequestedAtDesc(driver.getId()).stream()
                .map(apiMapper::toRideResponse)
                .toList();
    }

    @Transactional
    public Driver setAvailability(Driver driver, boolean available) {
        driver.setAvailable(available);
        return driverRepository.save(driver);
    }
}
