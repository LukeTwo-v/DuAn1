package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentRequest {
    private Long orderId;
    private String paymentMethod; // CASH, CREDIT_CARD, BANK_TRANSFER, MOMO
    private String paymentStatus; // PAID, UNPAID
}
