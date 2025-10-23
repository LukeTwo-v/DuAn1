package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.response.*;
import com.example.VoVanPhuc_2123110432.entity.*;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class OrderMapper {

    public OrderResponse toResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .userName(order.getUser().getUsername())
                .total(order.getTotal())
                .status(order.getStatus().name())
                .createdAt(order.getCreatedAt())
                .details(order.getOrderDetails().stream()
                        .map(detail -> OrderDetailResponse.builder()
                                .id(detail.getId())
                                .productName(detail.getProduct().getName())
                                .quantity(detail.getQuantity())
                                .price(detail.getPrice())
                                .build())
                        .collect(Collectors.toList()))
                .build();
    }
}
