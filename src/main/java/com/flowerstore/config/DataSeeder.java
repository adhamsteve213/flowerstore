package com.flowerstore.config;

import com.flowerstore.entity.Role;
import com.flowerstore.entity.User;
import com.flowerstore.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByUsername("adham21")) {
            User superAdmin = User.builder()
                    .username("adham21")
                    .email("admin@flowerstore.com")
                    .password(passwordEncoder.encode("adham2026"))
                    .fullName("Super Admin")
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(superAdmin);
            log.info("Super admin user 'adham21' created successfully");
        } else {
            log.info("Super admin user 'adham21' already exists");
        }
    }
}

