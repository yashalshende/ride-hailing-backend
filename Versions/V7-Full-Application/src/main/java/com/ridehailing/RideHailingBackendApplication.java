package com.ridehailing;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class RideHailingBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(RideHailingBackendApplication.class, args);
    }

}
