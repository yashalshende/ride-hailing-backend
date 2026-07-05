package com.ridehailing.repository;

import com.ridehailing.entity.Driver;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DriverRepository extends JpaRepository<Driver, Long> {
    Optional<Driver> findByUserId(Long userId);

    boolean existsByVehicleNo(String vehicleNo);

    boolean existsByLicenseNo(String licenseNo);
}
