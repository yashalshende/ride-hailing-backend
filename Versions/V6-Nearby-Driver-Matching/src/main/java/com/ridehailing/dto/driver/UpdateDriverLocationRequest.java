package com.ridehailing.dto.driver;

public record UpdateDriverLocationRequest(
        double latitude,
        double longitude
) {
}
