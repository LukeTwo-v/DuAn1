package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDetailRequest {
    private Long productId;
    private Integer quantity;
    private Double price;
}
