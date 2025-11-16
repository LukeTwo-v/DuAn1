package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.OrderRequest;
import com.example.VoVanPhuc_2123110432.dto.response.OrderResponse;
import com.example.VoVanPhuc_2123110432.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService service;

    // 🟣 ADMIN xem tất cả đơn hàng
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<OrderResponse>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    // 🟣 ADMIN hoặc USER đều có thể xem đơn theo ID (nếu là của mình)
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public ResponseEntity<OrderResponse> getById(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(service.getByIdForUser(id, email));
    }

    // ✅ USER đặt hàng — lấy email từ token
    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<OrderResponse> create(@RequestBody OrderRequest req, Authentication authentication) {
        String email = authentication.getName(); // lấy email từ JWT token
        return ResponseEntity.ok(service.create(req, email));
    }
}
