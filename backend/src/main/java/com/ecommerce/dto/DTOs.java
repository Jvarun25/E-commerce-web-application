package com.ecommerce.dto;

import com.ecommerce.model.Order;
import com.ecommerce.model.Product;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

// ── Auth ──────────────────────────────────────────────────────────────────────

public class AuthDTO {

    @Data public static class RegisterRequest {
        @NotBlank @Email private String email;
        @NotBlank @Size(min = 6) private String password;
        @NotBlank private String firstName;
        @NotBlank private String lastName;
    }

    @Data public static class LoginRequest {
        @NotBlank @Email private String email;
        @NotBlank private String password;
    }

    @Data @Builder public static class AuthResponse {
        private String token;
        private String email;
        private String firstName;
        private String lastName;
        private String role;
    }
}

// ── Product ───────────────────────────────────────────────────────────────────

class ProductDTO {

    @Data public static class Request {
        @NotBlank private String name;
        private String description;
        @NotNull @DecimalMin("0.01") private BigDecimal price;
        @NotNull @Min(0) private Integer stockQuantity;
        @NotBlank private String category;
        private String imageUrl;
    }

    @Data @Builder public static class Response {
        private Long id;
        private String name;
        private String description;
        private BigDecimal price;
        private Integer stockQuantity;
        private String category;
        private String imageUrl;
        private LocalDateTime createdAt;

        public static Response from(Product p) {
            return Response.builder()
                    .id(p.getId()).name(p.getName()).description(p.getDescription())
                    .price(p.getPrice()).stockQuantity(p.getStockQuantity())
                    .category(p.getCategory()).imageUrl(p.getImageUrl())
                    .createdAt(p.getCreatedAt()).build();
        }
    }
}

// ── Cart ──────────────────────────────────────────────────────────────────────

class CartDTO {

    @Data public static class AddItemRequest {
        @NotNull private Long productId;
        @NotNull @Min(1) private Integer quantity;
    }

    @Data public static class UpdateItemRequest {
        @NotNull private Long productId;
        @NotNull @Min(0) private Integer quantity;
    }

    @Data @Builder public static class ItemResponse {
        private Long productId;
        private String productName;
        private String imageUrl;
        private BigDecimal unitPrice;
        private Integer quantity;
        private BigDecimal subtotal;
    }

    @Data @Builder public static class CartResponse {
        private Long cartId;
        private List<ItemResponse> items;
        private BigDecimal total;
        private int itemCount;
    }
}

// ── Order ─────────────────────────────────────────────────────────────────────

class OrderDTO {

    @Data public static class PlaceOrderRequest {
        @NotBlank private String shippingAddress;
    }

    @Data @Builder public static class ItemResponse {
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
    }

    @Data @Builder public static class OrderResponse {
        private Long id;
        private List<ItemResponse> items;
        private BigDecimal totalAmount;
        private Order.OrderStatus status;
        private String shippingAddress;
        private LocalDateTime createdAt;
    }
}
