package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.ProductRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ProductResponse;
import com.example.VoVanPhuc_2123110432.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .price(product.getPrice())
                .description(product.getDescription())
                .image(product.getImage())
                .stock(product.getStock())
                .discount(product.getDiscount()) // ✅ thêm discount
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .brandName(product.getBrand() != null ? product.getBrand().getName() : null)
                .build();
    }

    public void updateEntity(Product product, ProductRequest request) {
        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setDescription(request.getDescription());
        product.setImage(request.getImage());
        product.setStock(request.getStock());
        product.setDiscount(request.getDiscount() != null ? request.getDiscount() : 0.0); // ✅ cập nhật discount
    }
}
