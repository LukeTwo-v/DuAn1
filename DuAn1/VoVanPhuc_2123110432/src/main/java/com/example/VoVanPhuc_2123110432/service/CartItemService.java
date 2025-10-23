package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.CartItemRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CartItemResponse;
import java.util.List;

public interface CartItemService {
    List<CartItemResponse> getAll();
    CartItemResponse add(CartItemRequest request);
    void delete(Long id);
}
