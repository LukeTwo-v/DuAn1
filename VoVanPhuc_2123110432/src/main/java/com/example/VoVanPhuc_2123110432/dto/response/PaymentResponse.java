package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponse {
    private Long id;
    private String paymentMethod;
    private String paymentStatus;
    private LocalDateTime paymentDate;
    private Long orderId;
}
