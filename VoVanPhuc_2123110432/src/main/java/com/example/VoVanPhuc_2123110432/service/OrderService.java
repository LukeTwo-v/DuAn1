package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.OrderRequest;
import com.example.VoVanPhuc_2123110432.dto.response.OrderResponse;

import java.util.List;

public interface OrderService {

    List<OrderResponse> getAll();

    OrderResponse getById(Long id);

    OrderResponse create(OrderRequest request, String email);
    OrderResponse getByIdForUser(Long id, String email);
}
