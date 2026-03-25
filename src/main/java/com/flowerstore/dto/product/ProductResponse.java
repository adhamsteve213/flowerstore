package com.flowerstore.dto.product;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String imageType;
    private String imageName;
    private Integer stockQuantity;
    private String category;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ProductResponse() {}

    public ProductResponse(Long id, String name, String description, BigDecimal price, String imageType, String imageName, Integer stockQuantity, String category, Boolean active, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id; this.name = name; this.description = description; this.price = price;
        this.imageType = imageType; this.imageName = imageName; this.stockQuantity = stockQuantity;
        this.category = category; this.active = active; this.createdAt = createdAt; this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public String getImageType() { return imageType; }
    public void setImageType(String imageType) { this.imageType = imageType; }
    public String getImageName() { return imageName; }
    public void setImageName(String imageName) { this.imageName = imageName; }
    public Integer getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(Integer stockQuantity) { this.stockQuantity = stockQuantity; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public static ProductResponseBuilder builder() { return new ProductResponseBuilder(); }

    public static class ProductResponseBuilder {
        private Long id; private String name; private String description; private BigDecimal price;
        private String imageType; private String imageName; private Integer stockQuantity;
        private String category; private Boolean active; private LocalDateTime createdAt; private LocalDateTime updatedAt;

        public ProductResponseBuilder id(Long id) { this.id = id; return this; }
        public ProductResponseBuilder name(String name) { this.name = name; return this; }
        public ProductResponseBuilder description(String d) { this.description = d; return this; }
        public ProductResponseBuilder price(BigDecimal price) { this.price = price; return this; }
        public ProductResponseBuilder imageType(String t) { this.imageType = t; return this; }
        public ProductResponseBuilder imageName(String n) { this.imageName = n; return this; }
        public ProductResponseBuilder stockQuantity(Integer q) { this.stockQuantity = q; return this; }
        public ProductResponseBuilder category(String c) { this.category = c; return this; }
        public ProductResponseBuilder active(Boolean a) { this.active = a; return this; }
        public ProductResponseBuilder createdAt(LocalDateTime c) { this.createdAt = c; return this; }
        public ProductResponseBuilder updatedAt(LocalDateTime u) { this.updatedAt = u; return this; }
        public ProductResponse build() { return new ProductResponse(id, name, description, price, imageType, imageName, stockQuantity, category, active, createdAt, updatedAt); }
    }
}

