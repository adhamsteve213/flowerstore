package com.flowerstore.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "wishlists")
public class Wishlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @OneToMany(mappedBy = "wishlist", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<WishlistItem> items = new ArrayList<>();

    public Wishlist() {}

    public Wishlist(Long id, User user, List<WishlistItem> items) {
        this.id = id;
        this.user = user;
        this.items = items != null ? items : new ArrayList<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public List<WishlistItem> getItems() { return items; }
    public void setItems(List<WishlistItem> items) { this.items = items; }

    public static WishlistBuilder builder() { return new WishlistBuilder(); }

    public static class WishlistBuilder {
        private Long id;
        private User user;
        private List<WishlistItem> items = new ArrayList<>();

        public WishlistBuilder id(Long id) { this.id = id; return this; }
        public WishlistBuilder user(User user) { this.user = user; return this; }
        public WishlistBuilder items(List<WishlistItem> items) { this.items = items; return this; }
        public Wishlist build() { return new Wishlist(id, user, items); }
    }
}

