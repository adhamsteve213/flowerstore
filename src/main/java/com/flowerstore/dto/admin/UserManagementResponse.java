package com.flowerstore.dto.admin;

import com.flowerstore.entity.Role;
import java.time.LocalDateTime;

public class UserManagementResponse {
    private Long id;
    private String username;
    private String email;
    private String fullName;
    private Role role;
    private String phone;
    private String address;
    private LocalDateTime createdAt;

    public UserManagementResponse() {}

    public UserManagementResponse(Long id, String username, String email, String fullName, Role role, String phone, String address, LocalDateTime createdAt) {
        this.id = id; this.username = username; this.email = email; this.fullName = fullName;
        this.role = role; this.phone = phone; this.address = address; this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public String getFullName() { return fullName; }
    public Role getRole() { return role; }
    public String getPhone() { return phone; }
    public String getAddress() { return address; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static UserManagementResponseBuilder builder() { return new UserManagementResponseBuilder(); }

    public static class UserManagementResponseBuilder {
        private Long id; private String username; private String email; private String fullName;
        private Role role; private String phone; private String address; private LocalDateTime createdAt;
        public UserManagementResponseBuilder id(Long id) { this.id = id; return this; }
        public UserManagementResponseBuilder username(String u) { this.username = u; return this; }
        public UserManagementResponseBuilder email(String e) { this.email = e; return this; }
        public UserManagementResponseBuilder fullName(String f) { this.fullName = f; return this; }
        public UserManagementResponseBuilder role(Role r) { this.role = r; return this; }
        public UserManagementResponseBuilder phone(String p) { this.phone = p; return this; }
        public UserManagementResponseBuilder address(String a) { this.address = a; return this; }
        public UserManagementResponseBuilder createdAt(LocalDateTime c) { this.createdAt = c; return this; }
        public UserManagementResponse build() { return new UserManagementResponse(id, username, email, fullName, role, phone, address, createdAt); }
    }
}

