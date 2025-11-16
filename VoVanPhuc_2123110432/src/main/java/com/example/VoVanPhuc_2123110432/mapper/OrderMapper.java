package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.OrderDetailRequest;
import com.example.VoVanPhuc_2123110432.dto.request.OrderRequest;
import com.example.VoVanPhuc_2123110432.dto.response.OrderDetailResponse;
import com.example.VoVanPhuc_2123110432.dto.response.OrderResponse;
import com.example.VoVanPhuc_2123110432.entity.Order;
import com.example.VoVanPhuc_2123110432.entity.OrderDetail;
import com.example.VoVanPhuc_2123110432.entity.Product;
import com.example.VoVanPhuc_2123110432.entity.User;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class OrderMapper {

    // 🟢 Convert OrderRequest -> Order (chưa set user)
    public Order toEntity(OrderRequest req, User user, List<OrderDetail> orderDetails) {
        return Order.builder()
                .user(user)
                .total(req.getTotal())
                .status(Order.Status.valueOf(req.getStatus()))
                .orderDetails(orderDetails)
                .build();
    }

    // 🟢 Convert OrderDetailRequest -> OrderDetail
    public OrderDetail toOrderDetailEntity(OrderDetailRequest req, Product product, Order order) {
        return OrderDetail.builder()
                .order(order)
                .product(product)
                .price(req.getPrice())
                .quantity(req.getQuantity())
                .build();
    }

    // 🟢 Convert Order -> OrderResponse
    public OrderResponse toResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .userName(order.getUser().getFullName())
                .total(order.getTotal())
                .status(order.getStatus().name())
                .createdAt(order.getCreatedAt())
                .details(order.getOrderDetails() != null
                        ? order.getOrderDetails().stream().map(this::toOrderDetailResponse).collect(Collectors.toList())
                        : null)
                .build();
    }

    // 🟢 Convert OrderDetail -> OrderDetailResponse
    public OrderDetailResponse toOrderDetailResponse(OrderDetail detail) {
        return OrderDetailResponse.builder()
                .id(detail.getId())
                .productName(detail.getProduct().getName())
                .quantity(detail.getQuantity())
                .price(detail.getPrice())
                .build();
    }
}
