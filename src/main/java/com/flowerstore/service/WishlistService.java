package com.flowerstore.service;

import com.flowerstore.dto.wishlist.WishlistResponse;
import com.flowerstore.entity.*;
import com.flowerstore.exception.BadRequestException;
import com.flowerstore.exception.ResourceNotFoundException;
import com.flowerstore.repository.WishlistItemRepository;
import com.flowerstore.repository.WishlistRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;
    private final ProductService productService;

    public WishlistService(WishlistRepository wishlistRepository, WishlistItemRepository wishlistItemRepository, ProductService productService) {
        this.wishlistRepository = wishlistRepository;
        this.wishlistItemRepository = wishlistItemRepository;
        this.productService = productService;
    }

    @Transactional
    public Wishlist getOrCreateWishlist(User user) {
        return wishlistRepository.findByUser(user).orElseGet(() -> {
            Wishlist wishlist = Wishlist.builder().user(user).items(new ArrayList<>()).build();
            return wishlistRepository.save(wishlist);
        });
    }

    public WishlistResponse getWishlist(User user) {
        Wishlist wishlist = getOrCreateWishlist(user);
        return mapToResponse(wishlist);
    }

    @Transactional
    public WishlistResponse addItem(User user, Long productId) {
        Wishlist wishlist = getOrCreateWishlist(user);
        Product product = productService.getProductEntity(productId);
        if (wishlistItemRepository.existsByWishlistIdAndProductId(wishlist.getId(), productId))
            throw new BadRequestException("Product already in wishlist");
        WishlistItem item = WishlistItem.builder().wishlist(wishlist).product(product).build();
        wishlist.getItems().add(item);
        wishlistItemRepository.save(item);
        return mapToResponse(wishlistRepository.findById(wishlist.getId()).orElse(wishlist));
    }

    @Transactional
    public WishlistResponse removeItem(User user, Long itemId) {
        Wishlist wishlist = getOrCreateWishlist(user);
        WishlistItem item = wishlistItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Wishlist item not found"));
        if (!item.getWishlist().getId().equals(wishlist.getId()))
            throw new BadRequestException("Wishlist item does not belong to your wishlist");
        wishlist.getItems().remove(item);
        wishlistItemRepository.delete(item);
        return mapToResponse(wishlistRepository.findById(wishlist.getId()).orElse(wishlist));
    }

    @Transactional
    public WishlistResponse removeItemByProductId(User user, Long productId) {
        Wishlist wishlist = getOrCreateWishlist(user);
        WishlistItem item = wishlistItemRepository.findByWishlistIdAndProductId(wishlist.getId(), productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found in wishlist"));
        wishlist.getItems().remove(item);
        wishlistItemRepository.delete(item);
        return mapToResponse(wishlistRepository.findById(wishlist.getId()).orElse(wishlist));
    }

    private WishlistResponse mapToResponse(Wishlist wishlist) {
        var items = wishlist.getItems().stream().map(item ->
                WishlistResponse.WishlistItemResponse.builder()
                        .id(item.getId()).productId(item.getProduct().getId())
                        .productName(item.getProduct().getName()).productPrice(item.getProduct().getPrice())
                        .productImageType(item.getProduct().getImageType()).category(item.getProduct().getCategory())
                        .inStock(item.getProduct().getStockQuantity() > 0).addedAt(item.getAddedAt())
                        .build()
        ).collect(Collectors.toList());
        return WishlistResponse.builder().id(wishlist.getId()).items(items).build();
    }
}

