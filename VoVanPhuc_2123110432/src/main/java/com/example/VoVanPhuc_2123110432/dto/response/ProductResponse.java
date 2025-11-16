package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponse {
    private Long id;
    private String name;
    private Double price;
    private String description;
    private String image;
    private Integer stock;
    private Double discount; // ✅ Thêm discount
    private String categoryName;
    private String brandName;
}
