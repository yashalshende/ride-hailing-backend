package com.ridehailing.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRiderRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @NotBlank
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must contain 10 to 15 digits") String phone,
        @NotBlank
        @Size(min = 6, message = "Password must contain at least 6 characters") String password
) {
}
