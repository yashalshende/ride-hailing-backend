package com.ridehailing.service;

import com.ridehailing.entity.Rider;
import com.ridehailing.exception.ResourceNotFoundException;
import com.ridehailing.repository.RiderRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RiderService {

    private final RiderRepository riderRepository;

    public Rider createRider(Rider rider) {
        return riderRepository.save(rider);
    }

    public List<Rider> getAllRiders() {
        return riderRepository.findAll();
    }

    public Rider getRiderById(Long id) {
        return riderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Rider not found with id: " + id));
    }
}
