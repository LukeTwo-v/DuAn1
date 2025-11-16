package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDetailResponse {
    private Long id;
    private String productName;
    private Integer quantity;
    private Double price;
}
