package com.ridehailing.controller;

import com.ridehailing.dto.driver.DriverResponse;
import com.ridehailing.dto.driver.UpdateAvailabilityRequest;
import com.ridehailing.dto.driver.UpdateDriverLocationRequest;
import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.service.DriverService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping("/me")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public DriverResponse getMyProfile(@AuthenticationPrincipal UserAccount currentUser) {
        return driverService.getMyProfile(currentUser);
    }

    @GetMapping("/me/rides")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public List<RideResponse> getMyRides(@AuthenticationPrincipal UserAccount currentUser) {
        return driverService.getMyRides(currentUser);
    }

    @GetMapping("/me/nearby-requests")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public List<RideResponse> getNearbyRequestedRides(@AuthenticationPrincipal UserAccount currentUser) {
        return driverService.getNearbyRequestedRides(currentUser);
    }

    @PatchMapping("/me/location")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public DriverResponse updateLocation(@AuthenticationPrincipal UserAccount currentUser,
                                         @Valid @RequestBody UpdateDriverLocationRequest request) {
        return driverService.updateLocation(currentUser, request);
    }

    @PatchMapping("/me/availability")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public DriverResponse updateAvailability(@AuthenticationPrincipal UserAccount currentUser,
                                             @Valid @RequestBody UpdateAvailabilityRequest request) {
        return driverService.updateAvailability(currentUser, request);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public List<DriverResponse> getAllDrivers() {
        return driverService.getAllDrivers();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public DriverResponse getDriverById(@PathVariable Long id) {
        return driverService.getDriverProfile(id);
    }
}
