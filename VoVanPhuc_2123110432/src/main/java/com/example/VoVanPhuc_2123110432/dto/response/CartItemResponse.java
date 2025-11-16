package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemResponse {
    private Long id;
    private String userName;
    private Long productId;      // ✅ thêm dòng này
    private String productName;
    private String productImage; // ✅ thêm dòng này (frontend dùng hiển thị ảnh)
    private Double price;        // ✅ thêm dòng này (nếu muốn hiển thị giá)
    private Integer quantity;
}
