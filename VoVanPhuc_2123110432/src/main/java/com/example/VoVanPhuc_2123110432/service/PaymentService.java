package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.PaymentRequest;
import com.example.VoVanPhuc_2123110432.dto.response.PaymentResponse;
import java.util.List;

public interface PaymentService {
    List<PaymentResponse> getAll();
    PaymentResponse create(PaymentRequest request);
}
