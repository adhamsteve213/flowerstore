package com.flowerstore.dto.wishlist;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class WishlistResponse {
    private Long id;
    private List<WishlistItemResponse> items;

    public WishlistResponse() {}
    public WishlistResponse(Long id, List<WishlistItemResponse> items) { this.id = id; this.items = items; }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public List<WishlistItemResponse> getItems() { return items; }
    public void setItems(List<WishlistItemResponse> items) { this.items = items; }

    public static WishlistResponseBuilder builder() { return new WishlistResponseBuilder(); }

    public static class WishlistResponseBuilder {
        private Long id; private List<WishlistItemResponse> items;
        public WishlistResponseBuilder id(Long id) { this.id = id; return this; }
        public WishlistResponseBuilder items(List<WishlistItemResponse> items) { this.items = items; return this; }
        public WishlistResponse build() { return new WishlistResponse(id, items); }
    }

    public static class WishlistItemResponse {
        private Long id;
        private Long productId;
        private String productName;
        private BigDecimal productPrice;
        private String productImageType;
        private String category;
        private Boolean inStock;
        private LocalDateTime addedAt;

        public WishlistItemResponse() {}
        public WishlistItemResponse(Long id, Long productId, String productName, BigDecimal productPrice, String productImageType, String category, Boolean inStock, LocalDateTime addedAt) {
            this.id = id; this.productId = productId; this.productName = productName; this.productPrice = productPrice;
            this.productImageType = productImageType; this.category = category; this.inStock = inStock; this.addedAt = addedAt;
        }

        public Long getId() { return id; }
        public Long getProductId() { return productId; }
        public String getProductName() { return productName; }
        public BigDecimal getProductPrice() { return productPrice; }
        public String getProductImageType() { return productImageType; }
        public String getCategory() { return category; }
        public Boolean getInStock() { return inStock; }
        public LocalDateTime getAddedAt() { return addedAt; }

        public static WishlistItemResponseBuilder builder() { return new WishlistItemResponseBuilder(); }

        public static class WishlistItemResponseBuilder {
            private Long id; private Long productId; private String productName; private BigDecimal productPrice;
            private String productImageType; private String category; private Boolean inStock; private LocalDateTime addedAt;
            public WishlistItemResponseBuilder id(Long id) { this.id = id; return this; }
            public WishlistItemResponseBuilder productId(Long pid) { this.productId = pid; return this; }
            public WishlistItemResponseBuilder productName(String pn) { this.productName = pn; return this; }
            public WishlistItemResponseBuilder productPrice(BigDecimal pp) { this.productPrice = pp; return this; }
            public WishlistItemResponseBuilder productImageType(String pit) { this.productImageType = pit; return this; }
            public WishlistItemResponseBuilder category(String c) { this.category = c; return this; }
            public WishlistItemResponseBuilder inStock(Boolean is) { this.inStock = is; return this; }
            public WishlistItemResponseBuilder addedAt(LocalDateTime a) { this.addedAt = a; return this; }
            public WishlistItemResponse build() { return new WishlistItemResponse(id, productId, productName, productPrice, productImageType, category, inStock, addedAt); }
        }
    }
}

