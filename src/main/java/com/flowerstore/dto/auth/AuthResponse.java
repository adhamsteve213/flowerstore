package com.flowerstore.dto.auth;

import com.flowerstore.entity.Role;

public class AuthResponse {
    private String token;
    private String username;
    private String email;
    private String fullName;
    private Role role;
    private Long userId;

    public AuthResponse() {}

    public AuthResponse(String token, String username, String email, String fullName, Role role, Long userId) {
        this.token = token; this.username = username; this.email = email;
        this.fullName = fullName; this.role = role; this.userId = userId;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public static AuthResponseBuilder builder() { return new AuthResponseBuilder(); }

    public static class AuthResponseBuilder {
        private String token;
        private String username;
        private String email;
        private String fullName;
        private Role role;
        private Long userId;

        public AuthResponseBuilder token(String token) { this.token = token; return this; }
        public AuthResponseBuilder username(String username) { this.username = username; return this; }
        public AuthResponseBuilder email(String email) { this.email = email; return this; }
        public AuthResponseBuilder fullName(String fullName) { this.fullName = fullName; return this; }
        public AuthResponseBuilder role(Role role) { this.role = role; return this; }
        public AuthResponseBuilder userId(Long userId) { this.userId = userId; return this; }
        public AuthResponse build() { return new AuthResponse(token, username, email, fullName, role, userId); }
    }
}

