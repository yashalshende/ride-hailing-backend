package com.ridehailing.dto.auth;

import com.ridehailing.enums.AppRole;

public record AuthResponse(
        String accessToken,
        String tokenType,
        Long userId,
        Long profileId,
        String name,
        String email,
        AppRole role
) {
}
