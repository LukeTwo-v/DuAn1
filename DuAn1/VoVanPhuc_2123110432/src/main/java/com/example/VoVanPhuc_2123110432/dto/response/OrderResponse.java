package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private String userName;
    private Double total;
    private String status;
    private LocalDateTime createdAt;
    private List<OrderDetailResponse> details;
}
