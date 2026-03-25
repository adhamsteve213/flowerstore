package com.flowerstore.controller;

import com.flowerstore.dto.order.CheckoutRequest;
import com.flowerstore.dto.order.OrderResponse;
import com.flowerstore.entity.User;
import com.flowerstore.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<OrderResponse> checkout(@AuthenticationPrincipal User user, @Valid @RequestBody CheckoutRequest request) {
        return ResponseEntity.ok(orderService.checkout(user, request));
    }

    @PostMapping("/confirm/{paymentIntentId}")
    public ResponseEntity<OrderResponse> confirmPayment(@PathVariable String paymentIntentId) {
        return ResponseEntity.ok(orderService.confirmPayment(paymentIntentId));
    }

    @GetMapping
    public ResponseEntity<Page<OrderResponse>> getUserOrders(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(orderService.getUserOrders(user, PageRequest.of(page, size, Sort.by("createdAt").descending())));
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getOrder(@AuthenticationPrincipal User user, @PathVariable Long orderId) {
        return ResponseEntity.ok(orderService.getOrderById(user, orderId));
    }
}

