package com.ecommerce.controller;

import com.ecommerce.model.*;
import com.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getCart(@AuthenticationPrincipal User user) {
        Cart cart = cartService.getOrCreateCart(user);
        return ResponseEntity.ok(toCartResponse(cart));
    }

    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addItem(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, Object> body) {
        Long productId = Long.parseLong(body.get("productId").toString());
        int quantity = Integer.parseInt(body.getOrDefault("quantity", 1).toString());
        Cart cart = cartService.addItem(user, productId, quantity);
        return ResponseEntity.ok(toCartResponse(cart));
    }

    @PutMapping("/update")
    public ResponseEntity<Map<String, Object>> updateItem(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, Object> body) {
        Long productId = Long.parseLong(body.get("productId").toString());
        int quantity = Integer.parseInt(body.get("quantity").toString());
        Cart cart = cartService.updateItem(user, productId, quantity);
        return ResponseEntity.ok(toCartResponse(cart));
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<Map<String, Object>> removeItem(
            @AuthenticationPrincipal User user,
            @PathVariable Long productId) {
        Cart cart = cartService.removeItem(user, productId);
        return ResponseEntity.ok(toCartResponse(cart));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(@AuthenticationPrincipal User user) {
        cartService.clearCart(user);
        return ResponseEntity.noContent().build();
    }

    private Map<String, Object> toCartResponse(Cart cart) {
        List<Map<String, Object>> items = cart.getItems().stream().map(item -> Map.<String, Object>of(
                "productId", item.getProduct().getId(),
                "productName", item.getProduct().getName(),
                "imageUrl", item.getProduct().getImageUrl() != null ? item.getProduct().getImageUrl() : "",
                "unitPrice", item.getProduct().getPrice(),
                "quantity", item.getQuantity(),
                "subtotal", item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity()))
        )).toList();

        return Map.of(
                "cartId", cart.getId(),
                "items", items,
                "total", cart.getTotal(),
                "itemCount", cart.getItems().stream().mapToInt(CartItem::getQuantity).sum()
        );
    }
}
