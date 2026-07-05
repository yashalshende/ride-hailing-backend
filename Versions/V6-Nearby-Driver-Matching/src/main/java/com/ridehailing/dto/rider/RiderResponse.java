package com.ridehailing.dto.rider;

public record RiderResponse(
        Long id,
        Long userId,
        String name,
        String email,
        String phone
) {
}
