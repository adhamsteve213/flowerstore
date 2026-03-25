package com.flowerstore.dto.order;

import com.flowerstore.entity.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class OrderResponse {
    private Long id;
    private BigDecimal totalAmount;
    private OrderStatus status;
    private String stripeClientSecret;
    private String shippingAddress;
    private String shippingPhone;
    private String shippingName;
    private List<OrderItemResponse> items;
    private LocalDateTime createdAt;
    private LocalDateTime paidAt;
    private String customerUsername;
    private String customerEmail;

    public OrderResponse() {}

    public OrderResponse(Long id, BigDecimal totalAmount, OrderStatus status, String stripeClientSecret, String shippingAddress, String shippingPhone, String shippingName, List<OrderItemResponse> items, LocalDateTime createdAt, LocalDateTime paidAt, String customerUsername, String customerEmail) {
        this.id = id; this.totalAmount = totalAmount; this.status = status; this.stripeClientSecret = stripeClientSecret;
        this.shippingAddress = shippingAddress; this.shippingPhone = shippingPhone; this.shippingName = shippingName;
        this.items = items; this.createdAt = createdAt; this.paidAt = paidAt;
        this.customerUsername = customerUsername; this.customerEmail = customerEmail;
    }

    public Long getId() { return id; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public OrderStatus getStatus() { return status; }
    public String getStripeClientSecret() { return stripeClientSecret; }
    public String getShippingAddress() { return shippingAddress; }
    public String getShippingPhone() { return shippingPhone; }
    public String getShippingName() { return shippingName; }
    public List<OrderItemResponse> getItems() { return items; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getPaidAt() { return paidAt; }
    public String getCustomerUsername() { return customerUsername; }
    public String getCustomerEmail() { return customerEmail; }

    public static OrderResponseBuilder builder() { return new OrderResponseBuilder(); }

    public static class OrderResponseBuilder {
        private Long id; private BigDecimal totalAmount; private OrderStatus status; private String stripeClientSecret;
        private String shippingAddress; private String shippingPhone; private String shippingName;
        private List<OrderItemResponse> items; private LocalDateTime createdAt; private LocalDateTime paidAt;
        private String customerUsername; private String customerEmail;

        public OrderResponseBuilder id(Long id) { this.id = id; return this; }
        public OrderResponseBuilder totalAmount(BigDecimal ta) { this.totalAmount = ta; return this; }
        public OrderResponseBuilder status(OrderStatus s) { this.status = s; return this; }
        public OrderResponseBuilder stripeClientSecret(String s) { this.stripeClientSecret = s; return this; }
        public OrderResponseBuilder shippingAddress(String s) { this.shippingAddress = s; return this; }
        public OrderResponseBuilder shippingPhone(String s) { this.shippingPhone = s; return this; }
        public OrderResponseBuilder shippingName(String s) { this.shippingName = s; return this; }
        public OrderResponseBuilder items(List<OrderItemResponse> items) { this.items = items; return this; }
        public OrderResponseBuilder createdAt(LocalDateTime c) { this.createdAt = c; return this; }
        public OrderResponseBuilder paidAt(LocalDateTime p) { this.paidAt = p; return this; }
        public OrderResponseBuilder customerUsername(String cu) { this.customerUsername = cu; return this; }
        public OrderResponseBuilder customerEmail(String ce) { this.customerEmail = ce; return this; }
        public OrderResponse build() { return new OrderResponse(id, totalAmount, status, stripeClientSecret, shippingAddress, shippingPhone, shippingName, items, createdAt, paidAt, customerUsername, customerEmail); }
    }

    public static class OrderItemResponse {
        private Long id;
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal priceAtPurchase;
        private BigDecimal subtotal;

        public OrderItemResponse() {}
        public OrderItemResponse(Long id, Long productId, String productName, Integer quantity, BigDecimal priceAtPurchase, BigDecimal subtotal) {
            this.id = id; this.productId = productId; this.productName = productName;
            this.quantity = quantity; this.priceAtPurchase = priceAtPurchase; this.subtotal = subtotal;
        }

        public Long getId() { return id; }
        public Long getProductId() { return productId; }
        public String getProductName() { return productName; }
        public Integer getQuantity() { return quantity; }
        public BigDecimal getPriceAtPurchase() { return priceAtPurchase; }
        public BigDecimal getSubtotal() { return subtotal; }

        public static OrderItemResponseBuilder builder() { return new OrderItemResponseBuilder(); }

        public static class OrderItemResponseBuilder {
            private Long id; private Long productId; private String productName;
            private Integer quantity; private BigDecimal priceAtPurchase; private BigDecimal subtotal;
            public OrderItemResponseBuilder id(Long id) { this.id = id; return this; }
            public OrderItemResponseBuilder productId(Long pid) { this.productId = pid; return this; }
            public OrderItemResponseBuilder productName(String pn) { this.productName = pn; return this; }
            public OrderItemResponseBuilder quantity(Integer q) { this.quantity = q; return this; }
            public OrderItemResponseBuilder priceAtPurchase(BigDecimal p) { this.priceAtPurchase = p; return this; }
            public OrderItemResponseBuilder subtotal(BigDecimal s) { this.subtotal = s; return this; }
            public OrderItemResponse build() { return new OrderItemResponse(id, productId, productName, quantity, priceAtPurchase, subtotal); }
        }
    }
}

