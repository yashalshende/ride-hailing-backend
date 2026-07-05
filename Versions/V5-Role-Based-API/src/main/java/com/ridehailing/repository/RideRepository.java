package com.ridehailing.repository;

import com.ridehailing.entity.Ride;
import com.ridehailing.enums.RideStatus;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RideRepository extends JpaRepository<Ride, Long> {

    boolean existsByRiderIdAndStatusIn(Long riderId, Collection<RideStatus> statuses);

    boolean existsByDriverIdAndStatusIn(Long driverId, Collection<RideStatus> statuses);

    List<Ride> findAllByRiderIdOrderByRequestedAtDesc(Long riderId);

    List<Ride> findAllByDriverIdOrderByRequestedAtDesc(Long driverId);
}
