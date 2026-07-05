package com.ridehailing.controller;

import com.ridehailing.dto.auth.AuthResponse;
import com.ridehailing.dto.auth.LoginRequest;
import com.ridehailing.dto.auth.RegisterDriverRequest;
import com.ridehailing.dto.auth.RegisterRiderRequest;
import com.ridehailing.dto.auth.UserProfileResponse;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/rider")
    public AuthResponse registerRider(@Valid @RequestBody RegisterRiderRequest request) {
        return authService.registerRider(request);
    }

    @PostMapping("/register/driver")
    public AuthResponse registerDriver(@Valid @RequestBody RegisterDriverRequest request) {
        return authService.registerDriver(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserProfileResponse getCurrentUser(@AuthenticationPrincipal UserAccount currentUser) {
        return authService.getCurrentUserProfile(currentUser);
    }
}
