package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.OrderDetailRequest;
import com.example.VoVanPhuc_2123110432.dto.request.OrderRequest;
import com.example.VoVanPhuc_2123110432.dto.response.OrderDetailResponse;
import com.example.VoVanPhuc_2123110432.dto.response.OrderResponse;
import com.example.VoVanPhuc_2123110432.entity.Order;
import com.example.VoVanPhuc_2123110432.entity.OrderDetail;
import com.example.VoVanPhuc_2123110432.entity.Product;
import com.example.VoVanPhuc_2123110432.entity.User;
import com.example.VoVanPhuc_2123110432.repository.OrderRepository;
import com.example.VoVanPhuc_2123110432.repository.ProductRepository;
import com.example.VoVanPhuc_2123110432.repository.UserRepository;
import com.example.VoVanPhuc_2123110432.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    public List<OrderResponse> getAll() {
        return orderRepository.findAll()
                .stream()
                .map(this::mapToOrderResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponse getById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        return mapToOrderResponse(order);
    }

    @Override
    public OrderResponse create(OrderRequest request) {
        // Lấy User
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + request.getUserId()));

        // Tạo Order
        Order order = Order.builder()
                .user(user)
                .total(request.getTotal())
                .status(Order.Status.valueOf(request.getStatus()))
                .build();

        // Tạo OrderDetail
        List<OrderDetail> details = request.getDetails().stream().map(d -> {
            Product product = productRepository.findById(d.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + d.getProductId()));
            OrderDetail detail = OrderDetail.builder()
                    .order(order)
                    .product(product)
                    .quantity(d.getQuantity())
                    .price(d.getPrice())
                    .build();
            return detail;
        }).toList();

        order.setOrderDetails(details);

        Order savedOrder = orderRepository.save(order);

        return mapToOrderResponse(savedOrder);
    }

    // ---------------- Mapping ----------------
    private OrderResponse mapToOrderResponse(Order order) {
        List<OrderDetailResponse> detailResponses = order.getOrderDetails().stream().map(d ->
                OrderDetailResponse.builder()
                        .id(d.getId())
                        .productName(d.getProduct().getName())
                        .quantity(d.getQuantity())
                        .price(d.getPrice())
                        .build()
        ).toList();

        return OrderResponse.builder()
                .id(order.getId())
                .userName(order.getUser().getUsername())
                .total(order.getTotal())
                .status(order.getStatus().name())
                .createdAt(order.getCreatedAt())
                .details(detailResponses)
                .build();
    }
}
