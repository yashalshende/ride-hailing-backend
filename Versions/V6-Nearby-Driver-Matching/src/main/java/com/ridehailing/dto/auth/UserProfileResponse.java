package com.ridehailing.dto.auth;

import com.ridehailing.enums.AppRole;

public record UserProfileResponse(
        Long userId,
        Long profileId,
        String name,
        String email,
        String phone,
        AppRole role
) {
}
