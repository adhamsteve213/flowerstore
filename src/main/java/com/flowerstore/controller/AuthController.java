package com.flowerstore.controller;

import com.flowerstore.dto.auth.AuthResponse;
import com.flowerstore.dto.auth.LoginRequest;
import com.flowerstore.dto.auth.RegisterRequest;
import com.flowerstore.dto.auth.SupabaseAuthRequest;
import com.flowerstore.service.AuthService;
import com.flowerstore.service.SupabaseAuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final SupabaseAuthService supabaseAuthService;

    public AuthController(AuthService authService, SupabaseAuthService supabaseAuthService) {
        this.authService = authService;
        this.supabaseAuthService = supabaseAuthService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    /**
     * Authenticate via Supabase Google OAuth.
     *
     * Frontend flow:
     * 1. Call supabase.auth.signInWithOAuth({ provider: 'google' })
     * 2. After redirect, get the session: supabase.auth.getSession()
     * 3. Send the access_token to this endpoint
     * 4. Receive our app's JWT token back
     */
    @PostMapping("/supabase")
    public ResponseEntity<AuthResponse> supabaseAuth(@Valid @RequestBody SupabaseAuthRequest request) {
        return ResponseEntity.ok(supabaseAuthService.authenticateWithSupabase(request.getAccessToken()));
    }
}

