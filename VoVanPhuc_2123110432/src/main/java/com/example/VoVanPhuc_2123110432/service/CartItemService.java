package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.CartItemRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;

import java.util.List;

public interface CartItemService {

    // 🧑‍💼 Admin xem tất cả cart items
    List<CartItemResponse> getAll();

    // 🛒 User thêm sản phẩm vào giỏ
    CartItemResponse add(CartItemRequest req, String email);

    // ❌ Xóa item
    void delete(Long id);

    // 👤 User xem giỏ hàng riêng của mình
    List<CartItemResponse> getCartItemsByUser(String email);
}
