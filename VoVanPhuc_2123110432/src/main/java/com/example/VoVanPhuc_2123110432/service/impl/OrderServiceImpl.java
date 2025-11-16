package com.example.VoVanPhuc_2123110432.service.impl;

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

import java.time.LocalDateTime;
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
        public OrderResponse getByIdForUser(Long id, String email) {
                Order order = orderRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng ID: " + id));

                // ✅ Nếu người dùng không phải chủ đơn hàng và không phải ADMIN -> chặn
                if (!order.getUser().getEmail().equals(email)) {
                        throw new RuntimeException("Bạn không có quyền xem đơn hàng này!");
                }

                return mapToOrderResponse(order);
        }

        @Override
        public OrderResponse getById(Long id) {
                Order order = orderRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng ID: " + id));
                return mapToOrderResponse(order);
        }

        @Override
        public OrderResponse create(OrderRequest request, String email) {
                // ✅ Lấy user từ email trong token
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException(
                                                "Không tìm thấy người dùng với email: " + email));

                // ✅ Xử lý status mặc định (nếu FE không gửi)
                Order.Status status = Order.Status.PENDING;
                if (request.getStatus() != null) {
                        try {
                                status = Order.Status.valueOf(request.getStatus());
                        } catch (IllegalArgumentException e) {
                                status = Order.Status.PENDING;
                        }
                }

                // ✅ Tạo order mới
                Order order = Order.builder()
                                .user(user)
                                .total(0.0) // tạm thời 0, lát sẽ tính lại
                                .status(status)
                                .createdAt(LocalDateTime.now())
                                .build();

                // ✅ Tạo danh sách chi tiết đơn hàng
                List<OrderDetail> details = request.getDetails().stream().map(d -> {
                        Product product = productRepository.findById(d.getProductId())
                                        .orElseThrow(() -> new RuntimeException(
                                                        "Không tìm thấy sản phẩm ID: " + d.getProductId()));
                        return OrderDetail.builder()
                                        .order(order)
                                        .product(product)
                                        .quantity(d.getQuantity())
                                        .price(d.getPrice())
                                        .build();
                }).toList();

                order.setOrderDetails(details);

                // ✅ Tính lại tổng tiền
                double total = details.stream()
                                .mapToDouble(d -> d.getPrice() * d.getQuantity())
                                .sum();
                order.setTotal(total);

                Order savedOrder = orderRepository.save(order);
                return mapToOrderResponse(savedOrder);
        }

        // ---------------- Mapping ----------------
        private OrderResponse mapToOrderResponse(Order order) {
                List<OrderDetailResponse> detailResponses = order.getOrderDetails().stream()
                                .map(d -> OrderDetailResponse.builder()
                                                .id(d.getId())
                                                .productName(d.getProduct().getName())
                                                .quantity(d.getQuantity())
                                                .price(d.getPrice())
                                                .build())
                                .toList();

                return OrderResponse.builder()
                                .id(order.getId())
                                .userName(order.getUser().getFullName() != null
                                                ? order.getUser().getFullName()
                                                : order.getUser().getEmail())
                                .total(order.getTotal())
                                .status(order.getStatus().name())
                                .createdAt(order.getCreatedAt())
                                .details(detailResponses)
                                .build();
        }
}
