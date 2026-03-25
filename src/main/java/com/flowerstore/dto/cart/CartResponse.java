package com.flowerstore.dto.cart;

import java.math.BigDecimal;
import java.util.List;

public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
    private BigDecimal totalPrice;
    private Integer totalItems;

    public CartResponse() {}
    public CartResponse(Long id, List<CartItemResponse> items, BigDecimal totalPrice, Integer totalItems) {
        this.id = id; this.items = items; this.totalPrice = totalPrice; this.totalItems = totalItems;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public List<CartItemResponse> getItems() { return items; }
    public void setItems(List<CartItemResponse> items) { this.items = items; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
    public Integer getTotalItems() { return totalItems; }
    public void setTotalItems(Integer totalItems) { this.totalItems = totalItems; }

    public static CartResponseBuilder builder() { return new CartResponseBuilder(); }

    public static class CartResponseBuilder {
        private Long id; private List<CartItemResponse> items; private BigDecimal totalPrice; private Integer totalItems;
        public CartResponseBuilder id(Long id) { this.id = id; return this; }
        public CartResponseBuilder items(List<CartItemResponse> items) { this.items = items; return this; }
        public CartResponseBuilder totalPrice(BigDecimal tp) { this.totalPrice = tp; return this; }
        public CartResponseBuilder totalItems(Integer ti) { this.totalItems = ti; return this; }
        public CartResponse build() { return new CartResponse(id, items, totalPrice, totalItems); }
    }

    public static class CartItemResponse {
        private Long id;
        private Long productId;
        private String productName;
        private BigDecimal productPrice;
        private String productImageType;
        private Integer quantity;
        private BigDecimal subtotal;

        public CartItemResponse() {}
        public CartItemResponse(Long id, Long productId, String productName, BigDecimal productPrice, String productImageType, Integer quantity, BigDecimal subtotal) {
            this.id = id; this.productId = productId; this.productName = productName; this.productPrice = productPrice;
            this.productImageType = productImageType; this.quantity = quantity; this.subtotal = subtotal;
        }

        public Long getId() { return id; }
        public Long getProductId() { return productId; }
        public String getProductName() { return productName; }
        public BigDecimal getProductPrice() { return productPrice; }
        public String getProductImageType() { return productImageType; }
        public Integer getQuantity() { return quantity; }
        public BigDecimal getSubtotal() { return subtotal; }

        public static CartItemResponseBuilder builder() { return new CartItemResponseBuilder(); }

        public static class CartItemResponseBuilder {
            private Long id; private Long productId; private String productName; private BigDecimal productPrice;
            private String productImageType; private Integer quantity; private BigDecimal subtotal;
            public CartItemResponseBuilder id(Long id) { this.id = id; return this; }
            public CartItemResponseBuilder productId(Long pid) { this.productId = pid; return this; }
            public CartItemResponseBuilder productName(String pn) { this.productName = pn; return this; }
            public CartItemResponseBuilder productPrice(BigDecimal pp) { this.productPrice = pp; return this; }
            public CartItemResponseBuilder productImageType(String pit) { this.productImageType = pit; return this; }
            public CartItemResponseBuilder quantity(Integer q) { this.quantity = q; return this; }
            public CartItemResponseBuilder subtotal(BigDecimal s) { this.subtotal = s; return this; }
            public CartItemResponse build() { return new CartItemResponse(id, productId, productName, productPrice, productImageType, quantity, subtotal); }
        }
    }
}

