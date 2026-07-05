package com.ridehailing.controller;

import com.ridehailing.dto.ride.CompleteRideRequest;
import com.ridehailing.dto.ride.CreateRideRequest;
import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.service.RideService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/rides")
@RequiredArgsConstructor
public class RideController {

    private final RideService rideService;

    @PostMapping("/request")
    @PreAuthorize("hasAuthority('ROLE_RIDER')")
    public RideResponse requestRide(@AuthenticationPrincipal UserAccount currentUser,
                                    @Valid @RequestBody CreateRideRequest request) {
        return rideService.requestRide(currentUser, request);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public List<RideResponse> getAllRides() {
        return rideService.getAllRides();
    }

    @GetMapping("/{id}")
    public RideResponse getRideById(@PathVariable Long id,
                                    @AuthenticationPrincipal UserAccount currentUser) {
        return rideService.getRideById(id, currentUser);
    }

    @PatchMapping("/{id}/accept")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public RideResponse acceptRide(@PathVariable Long id,
                                   @AuthenticationPrincipal UserAccount currentUser) {
        return rideService.acceptRide(id, currentUser);
    }

    @PatchMapping("/{id}/start")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public RideResponse startRide(@PathVariable Long id,
                                  @AuthenticationPrincipal UserAccount currentUser) {
        return rideService.startRide(id, currentUser);
    }

    @PatchMapping("/{id}/complete")
    @PreAuthorize("hasAuthority('ROLE_DRIVER')")
    public RideResponse completeRide(@PathVariable Long id,
                                     @AuthenticationPrincipal UserAccount currentUser,
                                     @Valid @RequestBody CompleteRideRequest request) {
        return rideService.completeRide(id, currentUser, request);
    }

    @PatchMapping("/{id}/cancel")
    @PreAuthorize("hasAuthority('ROLE_RIDER')")
    public RideResponse cancelRide(@PathVariable Long id,
                                   @AuthenticationPrincipal UserAccount currentUser) {
        return rideService.cancelRide(id, currentUser);
    }
}
