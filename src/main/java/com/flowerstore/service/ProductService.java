package com.flowerstore.service;

import com.flowerstore.dto.product.ProductResponse;
import com.flowerstore.entity.Product;
import com.flowerstore.exception.BadRequestException;
import com.flowerstore.exception.ResourceNotFoundException;
import com.flowerstore.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    private static final List<String> ALLOWED_IMAGE_TYPES = List.of(
            "image/png", "image/jpeg", "image/jpg", "image/svg+xml"
    );

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductResponse createProduct(String name, String description, BigDecimal price,
                                          Integer stockQuantity, String category, MultipartFile image) throws IOException {
        validateImage(image);
        Product product = Product.builder()
                .name(name).description(description).price(price).stockQuantity(stockQuantity)
                .category(category).imageData(image.getBytes()).imageType(image.getContentType())
                .imageName(image.getOriginalFilename()).active(true).build();
        product = productRepository.save(product);
        return mapToResponse(product);
    }

    public ProductResponse updateProduct(Long id, String name, String description, BigDecimal price,
                                          Integer stockQuantity, String category, Boolean active, MultipartFile image) throws IOException {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        if (name != null) product.setName(name);
        if (description != null) product.setDescription(description);
        if (price != null) product.setPrice(price);
        if (stockQuantity != null) product.setStockQuantity(stockQuantity);
        if (category != null) product.setCategory(category);
        if (active != null) product.setActive(active);
        if (image != null && !image.isEmpty()) {
            validateImage(image);
            product.setImageData(image.getBytes());
            product.setImageType(image.getContentType());
            product.setImageName(image.getOriginalFilename());
        }
        product = productRepository.save(product);
        return mapToResponse(product);
    }

    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) throw new ResourceNotFoundException("Product not found with id: " + id);
        productRepository.deleteById(id);
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapToResponse(product);
    }

    public Product getProductEntity(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    public Page<ProductResponse> getAllProducts(Pageable pageable) {
        return productRepository.findByActiveTrue(pageable).map(this::mapToResponse);
    }

    public Page<ProductResponse> getAllProductsAdmin(Pageable pageable) {
        return productRepository.findAll(pageable).map(this::mapToResponse);
    }

    public Page<ProductResponse> searchProducts(String name, Pageable pageable) {
        return productRepository.findByNameContainingIgnoreCaseAndActiveTrue(name, pageable).map(this::mapToResponse);
    }

    public Page<ProductResponse> getProductsByCategory(String category, Pageable pageable) {
        return productRepository.findByCategoryAndActiveTrue(category, pageable).map(this::mapToResponse);
    }

    public byte[] getProductImage(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        if (product.getImageData() == null) throw new ResourceNotFoundException("No image found for product with id: " + id);
        return product.getImageData();
    }

    public String getProductImageType(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return product.getImageType();
    }

    private void validateImage(MultipartFile image) {
        if (image == null || image.isEmpty()) throw new BadRequestException("Image file is required");
        if (!ALLOWED_IMAGE_TYPES.contains(image.getContentType()))
            throw new BadRequestException("Only PNG, JPG, JPEG, and SVG images are allowed");
    }

    private ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId()).name(product.getName()).description(product.getDescription())
                .price(product.getPrice()).imageType(product.getImageType()).imageName(product.getImageName())
                .stockQuantity(product.getStockQuantity()).category(product.getCategory())
                .active(product.getActive()).createdAt(product.getCreatedAt()).updatedAt(product.getUpdatedAt())
                .build();
    }
}

