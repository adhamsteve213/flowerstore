package com.flowerstore.service;

import com.flowerstore.dto.cart.CartItemRequest;
import com.flowerstore.dto.cart.CartResponse;
import com.flowerstore.entity.*;
import com.flowerstore.exception.BadRequestException;
import com.flowerstore.exception.ResourceNotFoundException;
import com.flowerstore.repository.CartItemRepository;
import com.flowerstore.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductService productService;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository, ProductService productService) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productService = productService;
    }

    @Transactional
    public Cart getOrCreateCart(User user) {
        return cartRepository.findByUser(user).orElseGet(() -> {
            Cart cart = Cart.builder().user(user).items(new ArrayList<>()).build();
            return cartRepository.save(cart);
        });
    }

    public CartResponse getCart(User user) {
        Cart cart = getOrCreateCart(user);
        return mapToResponse(cart);
    }

    @Transactional
    public CartResponse addItem(User user, CartItemRequest request) {
        Cart cart = getOrCreateCart(user);
        Product product = productService.getProductEntity(request.getProductId());
        if (product.getStockQuantity() < request.getQuantity())
            throw new BadRequestException("Insufficient stock for product: " + product.getName());

        Optional<CartItem> existingItem = cartItemRepository.findByCartIdAndProductId(cart.getId(), product.getId());
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            int newQty = item.getQuantity() + request.getQuantity();
            if (product.getStockQuantity() < newQty)
                throw new BadRequestException("Insufficient stock for product: " + product.getName());
            item.setQuantity(newQty);
            cartItemRepository.save(item);
        } else {
            CartItem newItem = CartItem.builder().cart(cart).product(product).quantity(request.getQuantity()).build();
            cart.getItems().add(newItem);
            cartItemRepository.save(newItem);
        }
        return mapToResponse(cartRepository.findById(cart.getId()).orElse(cart));
    }

    @Transactional
    public CartResponse updateItem(User user, Long itemId, Integer quantity) {
        Cart cart = getOrCreateCart(user);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId()))
            throw new BadRequestException("Cart item does not belong to your cart");
        if (quantity <= 0) {
            cart.getItems().remove(item);
            cartItemRepository.delete(item);
        } else {
            if (item.getProduct().getStockQuantity() < quantity) throw new BadRequestException("Insufficient stock");
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }
        return mapToResponse(cartRepository.findById(cart.getId()).orElse(cart));
    }

    @Transactional
    public CartResponse removeItem(User user, Long itemId) {
        Cart cart = getOrCreateCart(user);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId()))
            throw new BadRequestException("Cart item does not belong to your cart");
        cart.getItems().remove(item);
        cartItemRepository.delete(item);
        return mapToResponse(cartRepository.findById(cart.getId()).orElse(cart));
    }

    @Transactional
    public void clearCart(User user) {
        Cart cart = getOrCreateCart(user);
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    private CartResponse mapToResponse(Cart cart) {
        var items = cart.getItems().stream().map(item -> CartResponse.CartItemResponse.builder()
                .id(item.getId()).productId(item.getProduct().getId())
                .productName(item.getProduct().getName()).productPrice(item.getProduct().getPrice())
                .productImageType(item.getProduct().getImageType()).quantity(item.getQuantity())
                .subtotal(item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .build()
        ).collect(Collectors.toList());

        BigDecimal total = items.stream().map(CartResponse.CartItemResponse::getSubtotal).reduce(BigDecimal.ZERO, BigDecimal::add);

        return CartResponse.builder()
                .id(cart.getId()).items(items).totalPrice(total)
                .totalItems(items.stream().mapToInt(CartResponse.CartItemResponse::getQuantity).sum())
                .build();
    }
}

