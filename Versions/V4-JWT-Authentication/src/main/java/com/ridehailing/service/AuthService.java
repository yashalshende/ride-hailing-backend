package com.ridehailing.service;

import com.ridehailing.dto.auth.AuthResponse;
import com.ridehailing.dto.auth.LoginRequest;
import com.ridehailing.dto.auth.RegisterDriverRequest;
import com.ridehailing.dto.auth.RegisterRiderRequest;
import com.ridehailing.dto.auth.UserProfileResponse;
import com.ridehailing.entity.Driver;
import com.ridehailing.entity.Rider;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.enums.AppRole;
import com.ridehailing.exception.BusinessException;
import com.ridehailing.repository.DriverRepository;
import com.ridehailing.repository.RiderRepository;
import com.ridehailing.repository.UserAccountRepository;
import com.ridehailing.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserAccountRepository userAccountRepository;
    private final RiderRepository riderRepository;
    private final DriverRepository driverRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse registerRider(RegisterRiderRequest request) {
        validateEmailAvailability(request.email());

        UserAccount user = new UserAccount();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPhone(request.phone());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(AppRole.ROLE_RIDER);

        UserAccount savedUser = userAccountRepository.save(user);

        Rider rider = new Rider();
        rider.setUser(savedUser);
        Rider savedRider = riderRepository.save(rider);

        return toAuthResponse(savedUser, savedRider.getId(), jwtService.generateToken(savedUser));
    }

    @Transactional
    public AuthResponse registerDriver(RegisterDriverRequest request) {
        validateEmailAvailability(request.email());
        if (driverRepository.existsByVehicleNo(request.vehicleNo())) {
            throw new BusinessException("Vehicle number already registered");
        }
        if (driverRepository.existsByLicenseNo(request.licenseNo())) {
            throw new BusinessException("License number already registered");
        }

        UserAccount user = new UserAccount();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPhone(request.phone());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(AppRole.ROLE_DRIVER);

        UserAccount savedUser = userAccountRepository.save(user);

        Driver driver = new Driver();
        driver.setUser(savedUser);
        driver.setVehicleNo(request.vehicleNo());
        driver.setLicenseNo(request.licenseNo());
        driver.setAvailable(true);

        Driver savedDriver = driverRepository.save(driver);

        return toAuthResponse(savedUser, savedDriver.getId(), jwtService.generateToken(savedUser));
    }

    public AuthResponse login(LoginRequest request) {
        UserAccount user = (UserAccount) authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        ).getPrincipal();

        return toAuthResponse(user, resolveProfileId(user), jwtService.generateToken(user));
    }

    public UserProfileResponse getCurrentUserProfile(UserAccount currentUser) {
        return new UserProfileResponse(
                currentUser.getId(),
                resolveProfileId(currentUser),
                currentUser.getName(),
                currentUser.getEmail(),
                currentUser.getPhone(),
                currentUser.getRole()
        );
    }

    private void validateEmailAvailability(String email) {
        if (userAccountRepository.existsByEmail(email)) {
            throw new BusinessException("Email is already registered");
        }
    }

    private Long resolveProfileId(UserAccount user) {
        return switch (user.getRole()) {
            case ROLE_RIDER -> riderRepository.findByUserId(user.getId()).map(Rider::getId).orElse(null);
            case ROLE_DRIVER -> driverRepository.findByUserId(user.getId()).map(Driver::getId).orElse(null);
        };
    }

    private AuthResponse toAuthResponse(UserAccount user, Long profileId, String token) {
        return new AuthResponse(
                token,
                "Bearer",
                user.getId(),
                profileId,
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
}
