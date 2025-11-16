package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BannerRequest {
    private String title;
    private String image;
    private String link;
    private String position; // TOP, MIDDLE, BOTTOM
    private String status;   // ACTIVE, INACTIVE
}
