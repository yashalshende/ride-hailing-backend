package com.ridehailing.service;

import com.ridehailing.dto.ride.RideResponse;
import com.ridehailing.dto.rider.RiderResponse;
import com.ridehailing.entity.Rider;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.mapper.ApiMapper;
import com.ridehailing.repository.RideRepository;
import com.ridehailing.repository.RiderRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RiderService {

    private final RiderRepository riderRepository;
    private final RideRepository rideRepository;
    private final ApiMapper apiMapper;

    public Rider getCurrentRider(UserAccount currentUser) {
        return riderRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Rider profile not found for user: " + currentUser.getId()));
    }

    public Rider getRiderById(Long id) {
        return riderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Rider not found with id: " + id));
    }

    public RiderResponse getMyProfile(UserAccount currentUser) {
        return apiMapper.toRiderResponse(getCurrentRider(currentUser));
    }

    public List<RiderResponse> getAllRiders() {
        return riderRepository.findAll().stream()
                .map(apiMapper::toRiderResponse)
                .toList();
    }

    public RiderResponse getRiderProfile(Long riderId) {
        return apiMapper.toRiderResponse(getRiderById(riderId));
    }

    public List<RideResponse> getMyRides(UserAccount currentUser) {
        Rider rider = getCurrentRider(currentUser);
        return rideRepository.findAllByRiderIdOrderByRequestedAtDesc(rider.getId()).stream()
                .map(apiMapper::toRideResponse)
                .toList();
    }
}
