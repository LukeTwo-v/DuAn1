package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductRequest {
    private String name;
    private Double price;
    private String description;
    private String image;
    private Integer stock;
    private Long categoryId;
    private Long brandId;
    private Double discount; // ✅ Thêm discount
}
