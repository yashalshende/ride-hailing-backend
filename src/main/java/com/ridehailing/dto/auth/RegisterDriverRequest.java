package com.ridehailing.dto.auth;

import com.ridehailing.enums.VehicleType;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterDriverRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @NotBlank
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must contain 10 to 15 digits") String phone,
        @NotBlank
        @Size(min = 6, message = "Password must contain at least 6 characters") String password,
        @NotBlank String vehicleNo,
        @NotBlank String licenseNo,
        @NotNull VehicleType vehicleType,
        @NotNull
        @DecimalMin(value = "-90.0", message = "Latitude must be at least -90")
        @DecimalMax(value = "90.0", message = "Latitude must be at most 90") Double currentLatitude,
        @NotNull
        @DecimalMin(value = "-180.0", message = "Longitude must be at least -180")
        @DecimalMax(value = "180.0", message = "Longitude must be at most 180") Double currentLongitude,
        @NotNull
        @DecimalMin(value = "1.0", message = "Service radius must be at least 1 km") Double serviceRadiusKm
) {
}
