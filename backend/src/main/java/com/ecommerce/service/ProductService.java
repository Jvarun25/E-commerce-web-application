package com.ecommerce.service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public Page<Product> getAll(int page, int size, String sortBy, String direction, String category, String search) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        if (search != null && !search.isBlank()) {
            return productRepository.search(search.trim(), pageable);
        }
        if (category != null && !category.isBlank()) {
            return productRepository.findByCategory(category, pageable);
        }
        return productRepository.findAll(pageable);
    }

    public Product getById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    public List<String> getCategories() {
        return productRepository.findAllCategories();
    }

    @Transactional
    public Product create(String name, String description, BigDecimal price, Integer stock, String category, String imageUrl) {
        Product product = Product.builder()
                .name(name).description(description).price(price)
                .stockQuantity(stock).category(category).imageUrl(imageUrl)
                .build();
        return productRepository.save(product);
    }

    @Transactional
    public Product update(Long id, String name, String description, BigDecimal price, Integer stock, String category, String imageUrl) {
        Product product = getById(id);
        if (name != null) product.setName(name);
        if (description != null) product.setDescription(description);
        if (price != null) product.setPrice(price);
        if (stock != null) product.setStockQuantity(stock);
        if (category != null) product.setCategory(category);
        if (imageUrl != null) product.setImageUrl(imageUrl);
        return productRepository.save(product);
    }

    @Transactional
    public void delete(Long id) {
        productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
        productRepository.deleteById(id);
    }
}
