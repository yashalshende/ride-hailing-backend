package com.ridehailing.controller;

import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.dto.rider.RiderResponse;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.service.RiderService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/riders")
@RequiredArgsConstructor
public class RiderController {

    private final RiderService riderService;

    @GetMapping("/me")
    @PreAuthorize("hasAuthority('ROLE_RIDER')")
    public RiderResponse getMyProfile(@AuthenticationPrincipal UserAccount currentUser) {
        return riderService.getMyProfile(currentUser);
    }

    @GetMapping("/me/rides")
    @PreAuthorize("hasAuthority('ROLE_RIDER')")
    public List<RideResponse> getMyRides(@AuthenticationPrincipal UserAccount currentUser) {
        return riderService.getMyRides(currentUser);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public List<RiderResponse> getAllRiders() {
        return riderService.getAllRiders();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public RiderResponse getRiderById(@PathVariable Long id) {
        return riderService.getRiderProfile(id);
    }
}
