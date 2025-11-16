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

    // ✅ ADMIN: Lấy tất cả cart items
    @Override
    public List<CartItemResponse> getAll() {
        return cartRepo.findAll()
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    // ✅ USER: Thêm sản phẩm vào giỏ (dựa theo email trong token)
    @Override
    public CartItemResponse add(CartItemRequest req, String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        Product product = productRepo.findById(req.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + req.getProductId()));

        // ✅ Kiểm tra nếu sản phẩm đã tồn tại trong giỏ → cộng dồn số lượng
        CartItem existingItem = cartRepo.findByUserAndProduct(user, product).orElse(null);
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + req.getQuantity());
            cartRepo.save(existingItem);
            return mapper.toResponse(existingItem);
        }

        CartItem item = CartItem.builder()
                .user(user)
                .product(product)
                .quantity(req.getQuantity())
                .build();

        cartRepo.save(item);
        return mapper.toResponse(item);
    }

    // ✅ USER: Xem giỏ hàng riêng
    @Override
    public List<CartItemResponse> getCartItemsByUser(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        return cartRepo.findByUser(user)
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    // ✅ Xóa item khỏi giỏ
    @Override
    public void delete(Long id) {
        cartRepo.deleteById(id);
    }
}
