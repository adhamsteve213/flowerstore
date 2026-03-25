package com.flowerstore.service;

import com.flowerstore.config.JwtService;
import com.flowerstore.dto.auth.AuthResponse;
import com.flowerstore.entity.Role;
import com.flowerstore.entity.User;
import com.flowerstore.exception.BadRequestException;
import com.flowerstore.repository.UserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Map;
import java.util.Optional;

@Service
public class SupabaseAuthService {

    private static final Logger log = LoggerFactory.getLogger(SupabaseAuthService.class);

    private final UserRepository userRepository;
    private final JwtService jwtService;

    @Value("${app.supabase.jwt-secret}")
    private String supabaseJwtSecret;

    @Value("${app.supabase.url}")
    private String supabaseUrl;

    public SupabaseAuthService(UserRepository userRepository, JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    /**
     * Verify Supabase access token, extract user info, create/find user in our DB,
     * and return our own JWT token.
     *
     * Flow:
     * 1. Frontend calls supabase.auth.signInWithOAuth({ provider: 'google' })
     * 2. After successful login, frontend gets the Supabase access_token
     * 3. Frontend sends that token to POST /api/auth/supabase
     * 4. This method verifies it and returns our app's JWT
     */
    public AuthResponse authenticateWithSupabase(String supabaseAccessToken) {
        Claims claims;
        try {
            claims = parseSupabaseToken(supabaseAccessToken);
        } catch (Exception e) {
            log.error("Failed to verify Supabase token: {}", e.getMessage());
            throw new BadRequestException("Invalid Supabase token");
        }

        // Extract user info from Supabase JWT claims
        String supabaseUserId = claims.getSubject(); // Supabase user UUID
        String email = extractEmail(claims);
        String fullName = extractFullName(claims);

        if (email == null || email.isBlank()) {
            throw new BadRequestException("Email not found in Supabase token");
        }

        // Find or create user in our database
        Optional<User> existingUser = userRepository.findByEmail(email);
        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
            // Update google ID / supabase ID if not set
            if (user.getGoogleId() == null) {
                user.setGoogleId(supabaseUserId);
                userRepository.save(user);
            }
        } else {
            // Create new user from Supabase/Google auth
            String username = generateUsername(email);
            user = User.builder()
                    .username(username)
                    .email(email)
                    .fullName(fullName != null ? fullName : "")
                    .googleId(supabaseUserId)
                    .role(Role.USER)
                    .build();
            userRepository.save(user);
            log.info("Created new user from Supabase OAuth: {}", email);
        }

        // Generate our app's JWT token
        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole())
                .userId(user.getId())
                .build();
    }

    private Claims parseSupabaseToken(String token) {
        // Supabase JWT secret is base64-encoded
        byte[] keyBytes = Decoders.BASE64.decode(supabaseJwtSecret);
        SecretKey key = Keys.hmacShaKeyFor(keyBytes);

        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    @SuppressWarnings("unchecked")
    private String extractEmail(Claims claims) {
        // Supabase stores email directly in claims
        String email = claims.get("email", String.class);
        if (email != null) return email;

        // Also check user_metadata
        Map<String, Object> userMetadata = claims.get("user_metadata", Map.class);
        if (userMetadata != null) {
            Object metaEmail = userMetadata.get("email");
            if (metaEmail != null) return metaEmail.toString();
        }

        return null;
    }

    @SuppressWarnings("unchecked")
    private String extractFullName(Claims claims) {
        // Check user_metadata for full_name or name
        Map<String, Object> userMetadata = claims.get("user_metadata", Map.class);
        if (userMetadata != null) {
            Object fullName = userMetadata.get("full_name");
            if (fullName != null) return fullName.toString();

            Object name = userMetadata.get("name");
            if (name != null) return name.toString();
        }
        return null;
    }

    private String generateUsername(String email) {
        String base = email.split("@")[0];
        String username = base + "_g";
        // Ensure uniqueness
        int counter = 1;
        while (userRepository.existsByUsername(username)) {
            username = base + "_g" + counter;
            counter++;
        }
        return username;
    }
}

