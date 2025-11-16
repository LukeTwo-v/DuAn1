package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;
import com.example.VoVanPhuc_2123110432.entity.CartItem;
import org.springframework.stereotype.Component;

@Component
public class CartItemMapper {
    public CartItemResponse toResponse(CartItem item) {
        return CartItemResponse.builder()
                .id(item.getId())
                .userName(item.getUser().getEmail())
                .productId(item.getProduct().getId())        // ✅ thêm
                .productName(item.getProduct().getName())
                .productImage(item.getProduct().getImage())  // ✅ thêm
                .price(item.getProduct().getPrice())         // ✅ thêm
                .quantity(item.getQuantity())
                .build();
    }
}
