package com.flowerstore.dto.auth;

import jakarta.validation.constraints.NotBlank;

public class SupabaseAuthRequest {
    @NotBlank(message = "Supabase access token is required")
    private String accessToken;

    public SupabaseAuthRequest() {}
    public SupabaseAuthRequest(String accessToken) { this.accessToken = accessToken; }

    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
}

