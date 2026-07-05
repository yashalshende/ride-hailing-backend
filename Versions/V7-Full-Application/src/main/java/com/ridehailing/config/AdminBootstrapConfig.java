package com.ridehailing.config;

import com.ridehailing.entity.UserAccount;
import com.ridehailing.enums.AppRole;
import com.ridehailing.repository.UserAccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class AdminBootstrapConfig {

    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner createDefaultAdmin(
            @Value("${app.admin.bootstrap:true}") boolean bootstrapAdmin,
            @Value("${app.admin.name:Project Admin}") String adminName,
            @Value("${app.admin.email:admin@ridehailing.com}") String adminEmail,
            @Value("${app.admin.phone:9999999999}") String adminPhone,
            @Value("${app.admin.password:Admin@123}") String adminPassword
    ) {
        return args -> {
            if (!bootstrapAdmin || userAccountRepository.existsByEmail(adminEmail)) {
                return;
            }

            UserAccount admin = new UserAccount();
            admin.setName(adminName);
            admin.setEmail(adminEmail);
            admin.setPhone(adminPhone);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(AppRole.ROLE_ADMIN);
            admin.setEnabled(true);

            userAccountRepository.save(admin);
        };
    }
}
