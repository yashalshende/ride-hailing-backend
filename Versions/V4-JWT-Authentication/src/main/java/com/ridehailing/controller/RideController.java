package com.ridehailing.controller;

import com.ridehailing.entity.Ride;
import com.ridehailing.enums.PaymentMethod;
import com.ridehailing.service.RideService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/rides")
@RequiredArgsConstructor
public class RideController {

    private final RideService rideService;

    @PostMapping("/request")
    public Ride requestRide(@Valid @RequestBody Ride ride) {
        return rideService.requestRide(ride);
    }

    @GetMapping
    public List<Ride> getAllRides() {
        return rideService.getAllRides();
    }

    @GetMapping("/{id}")
    public Ride getRideById(@PathVariable Long id) {
        return rideService.getRideById(id);
    }

    @PatchMapping("/{id}/accept")
    public Ride acceptRide(@PathVariable Long id, @RequestParam Long driverId) {
        return rideService.acceptRide(id, driverId);
    }

    @PatchMapping("/{id}/start")
    public Ride startRide(@PathVariable Long id) {
        return rideService.startRide(id);
    }

    @PatchMapping("/{id}/complete")
    public Ride completeRide(@PathVariable Long id,
                              @RequestParam double actualDistanceKm,
                              @RequestParam int actualDurationMinutes,
                              @RequestParam PaymentMethod paymentMethod) {
        return rideService.completeRide(id, actualDistanceKm, actualDurationMinutes, paymentMethod);
    }

    @PatchMapping("/{id}/cancel")
    public Ride cancelRide(@PathVariable Long id) {
        return rideService.cancelRide(id);
    }
}
