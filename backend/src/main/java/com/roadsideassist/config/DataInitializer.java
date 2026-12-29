package com.roadsideassist.config;

import com.roadsideassist.model.Role;
import com.roadsideassist.model.User;
import com.roadsideassist.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

/**
 * Optional seed user, disabled by default.
 * Set SEED_USER_EMAIL and SEED_USER_PASSWORD environment variables to enable.
 * No default credentials are built into the application.
 */
@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository,
                                      PasswordEncoder passwordEncoder,
                                      @Value("${app.seed.user-email:}") String seedEmail,
                                      @Value("${app.seed.user-password:}") String seedPassword) {
        return args -> {
            if (seedEmail == null || seedEmail.isBlank()
                    || seedPassword == null || seedPassword.isBlank()) {
                return;
            }
            if (userRepository.findByEmail(seedEmail).isEmpty()) {
                User user = new User();
                user.setEmail(seedEmail);
                user.setPassword(passwordEncoder.encode(seedPassword));
                user.setFullName("Seed User");
                user.setPhoneNumber("");
                user.setRole(Role.CUSTOMER);
                user.setCreatedAt(LocalDateTime.now());
                user.setUpdatedAt(LocalDateTime.now());
                userRepository.save(user);
            }
        };
    }
}
