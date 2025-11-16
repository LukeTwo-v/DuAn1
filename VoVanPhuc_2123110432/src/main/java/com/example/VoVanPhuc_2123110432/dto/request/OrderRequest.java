package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequest {
    private Long userId;
    private Double total;
    private String status = "PENDING"; // PENDING, PROCESSING, COMPLETED, CANCELLED
    private List<OrderDetailRequest> details;
}
