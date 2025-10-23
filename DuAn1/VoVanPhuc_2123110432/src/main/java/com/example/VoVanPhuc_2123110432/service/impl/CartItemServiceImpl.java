package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.CartItemRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;
import com.example.VoVanPhuc_2123110432.entity.*;
import com.example.VoVanPhuc_2123110432.mapper.CartItemMapper;
import com.example.VoVanPhuc_2123110432.repository.*;
import com.example.VoVanPhuc_2123110432.service.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartRepo;
    private final UserRepository userRepo;
    private final ProductRepository productRepo;
    private final CartItemMapper mapper;

    @Override
    public List<CartItemResponse> getAll() {
        return cartRepo.findAll().stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CartItemResponse add(CartItemRequest req) {
        User user = userRepo.findById(req.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepo.findById(req.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem item = CartItem.builder()
                .user(user)
                .product(product)
                .quantity(req.getQuantity())
                .build();

        cartRepo.save(item);
        return mapper.toResponse(item);
    }

    @Override
    public void delete(Long id) {
        cartRepo.deleteById(id);
    }
}
