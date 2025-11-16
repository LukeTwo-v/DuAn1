package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostRequest {
    private String title;
    private String content;
    private String image;
    private String status; // ACTIVE, INACTIVE
}
