package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.CartItemRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;
import com.example.VoVanPhuc_2123110432.service.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart-items")
@RequiredArgsConstructor
public class CartItemController {

    private final CartItemService service;

    @GetMapping
    public ResponseEntity<List<CartItemResponse>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @PostMapping
    public ResponseEntity<CartItemResponse> add(@RequestBody CartItemRequest req) {
        return ResponseEntity.ok(service.add(req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
