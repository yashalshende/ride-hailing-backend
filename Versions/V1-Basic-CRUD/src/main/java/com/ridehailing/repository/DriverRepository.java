package com.ridehailing.repository;

import com.ridehailing.entity.Driver;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DriverRepository extends JpaRepository<Driver, Long> {
    boolean existsByEmail(String email);

    boolean existsByVehicleNo(String vehicleNo);

    boolean existsByLicenseNo(String licenseNo);
}
