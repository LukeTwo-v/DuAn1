package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.PaymentRequest;
import com.example.VoVanPhuc_2123110432.dto.response.PaymentResponse;
import com.example.VoVanPhuc_2123110432.entity.*;
import com.example.VoVanPhuc_2123110432.mapper.PaymentMapper;
import com.example.VoVanPhuc_2123110432.repository.*;
import com.example.VoVanPhuc_2123110432.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepo;
    private final OrderRepository orderRepo;
    private final PaymentMapper paymentMapper;

    @Override
    public List<PaymentResponse> getAll() {
        return paymentRepo.findAll().stream()
                .map(paymentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PaymentResponse create(PaymentRequest req) {
        Order order = orderRepo.findById(req.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Payment payment = Payment.builder()
                .order(order)
                .paymentMethod(Payment.PaymentMethod.valueOf(req.getPaymentMethod()))
                .paymentStatus(Payment.PaymentStatus.valueOf(req.getPaymentStatus()))
                .paymentDate(LocalDateTime.now())
                .build();

        paymentRepo.save(payment);
        return paymentMapper.toResponse(payment);
    }
}
