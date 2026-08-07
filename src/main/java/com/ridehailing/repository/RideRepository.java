package com.ridehailing.repository;

import com.ridehailing.entity.Ride;
import com.ridehailing.enums.RideStatus;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface RideRepository extends JpaRepository<Ride, Long> {

    boolean existsByRiderIdAndStatusIn(Long riderId, Collection<RideStatus> statuses);

    boolean existsByDriverIdAndStatusIn(Long driverId, Collection<RideStatus> statuses);

    List<Ride> findAllByRiderIdOrderByRequestedAtDesc(Long riderId);

    List<Ride> findAllByDriverIdOrderByRequestedAtDesc(Long driverId);

    List<Ride> findAllByStatusOrderByRequestedAtDesc(RideStatus status);

    @Query(
            value = """
                    SELECT r.*
                    FROM rides r
                    JOIN drivers d ON d.id = :driverId
                    WHERE r.status = 'REQUESTED'
                      AND d.available = true
                      AND (d.vehicle_type IS NULL OR r.vehicle_type = d.vehicle_type)
                      AND SQRT(
                            POW((r.pickup_latitude - d.current_latitude) * 111.0, 2) +
                            POW((r.pickup_longitude - d.current_longitude) * 111.0, 2)
                      ) <= d.service_radius_km
                    ORDER BY r.requested_at ASC
                    """,
            nativeQuery = true
    )
    List<Ride> findNearbyRequestedRidesForDriver(@Param("driverId") Long driverId);
}
