package com.ridehailing.dto.auth;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterDriverRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must contain 10 to 15 digits") String phone,
        @Size(min = 6, message = "Password must contain at least 6 characters") String password,
        @NotBlank String vehicleNo,
        @NotBlank String licenseNo,
        double currentLatitude,
        double currentLongitude,
        @DecimalMin(value = "1.0", message = "Service radius must be at least 1 km") double serviceRadiusKm
) {
}
