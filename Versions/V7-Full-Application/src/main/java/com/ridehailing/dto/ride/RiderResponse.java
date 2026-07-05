package com.ridehailing.dto.ride;

public record RiderResponse(
        Long id,
        Long userId,
        String name,
        String email,
        String phone
) {
}
