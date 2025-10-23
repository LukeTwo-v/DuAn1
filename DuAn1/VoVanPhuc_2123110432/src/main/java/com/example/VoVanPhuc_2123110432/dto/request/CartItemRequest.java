package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemRequest {
    private Long userId;
    private Long productId;
    private Integer quantity;
}
