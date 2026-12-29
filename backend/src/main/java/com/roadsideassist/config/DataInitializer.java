package com.roadsideassist.config;

import com.roadsideassist.model.Role;
import com.roadsideassist.model.User;
import com.roadsideassist.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            String defaultEmail = "sathishkulanthaisamy@gmail.com";
            if (userRepository.findByEmail(defaultEmail).isEmpty()) {
                User user = new User();
                user.setEmail(defaultEmail);
                user.setPassword(passwordEncoder.encode("password")); // Default password
                user.setFullName("Sathish Kulanthaisamy");
                user.setPhoneNumber("1234567890");
                user.setRole(Role.CUSTOMER);
                user.setCreatedAt(LocalDateTime.now());
                user.setUpdatedAt(LocalDateTime.now());

                userRepository.save(user);
                System.out.println("Default user created: " + defaultEmail + " / password");
            }
        };
    }
}
