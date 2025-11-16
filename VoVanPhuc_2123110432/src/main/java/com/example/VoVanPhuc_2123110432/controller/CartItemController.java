package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.CartItemRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;
import com.example.VoVanPhuc_2123110432.service.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart-items")
@RequiredArgsConstructor
public class CartItemController {

    private final CartItemService cartItemService;

    // ✅ ADMIN: Lấy toàn bộ giỏ hàng
    @GetMapping("/all")
    public ResponseEntity<List<CartItemResponse>> getAll() {
        return ResponseEntity.ok(cartItemService.getAll());
    }

    // ✅ USER: Lấy giỏ hàng theo người dùng (dựa theo JWT token)
    @GetMapping
    public ResponseEntity<List<CartItemResponse>> getCartItemsForUser(Authentication authentication) {
        String email = authentication.getName(); // Lấy email từ JWT token
        List<CartItemResponse> cartItems = cartItemService.getCartItemsByUser(email);
        return ResponseEntity.ok(cartItems);
    }

    // ✅ USER: Thêm sản phẩm vào giỏ hàng
    @PostMapping
    public ResponseEntity<CartItemResponse> add(@RequestBody CartItemRequest req, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(cartItemService.add(req, email));
    }

    // ✅ ADMIN hoặc USER: Xóa sản phẩm khỏi giỏ hàng
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        cartItemService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
