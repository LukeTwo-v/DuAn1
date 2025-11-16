package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BannerResponse {
    private Long id;
    private String title;
    private String image;
    private String link;
    private String position;
    private String status;
}
