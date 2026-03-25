package com.flowerstore.controller;

import com.flowerstore.dto.wishlist.WishlistResponse;
import com.flowerstore.entity.User;
import com.flowerstore.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public ResponseEntity<WishlistResponse> getWishlist(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(wishlistService.getWishlist(user));
    }

    @PostMapping("/items/{productId}")
    public ResponseEntity<WishlistResponse> addItem(@AuthenticationPrincipal User user, @PathVariable Long productId) {
        return ResponseEntity.ok(wishlistService.addItem(user, productId));
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<WishlistResponse> removeItem(@AuthenticationPrincipal User user, @PathVariable Long itemId) {
        return ResponseEntity.ok(wishlistService.removeItem(user, itemId));
    }

    @DeleteMapping("/items/product/{productId}")
    public ResponseEntity<WishlistResponse> removeByProduct(@AuthenticationPrincipal User user, @PathVariable Long productId) {
        return ResponseEntity.ok(wishlistService.removeItemByProductId(user, productId));
    }
}

