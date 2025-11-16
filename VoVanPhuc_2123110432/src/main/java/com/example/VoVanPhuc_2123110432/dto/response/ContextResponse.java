package com.example.VoVanPhuc_2123110432.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContextResponse {
    private Long id;
    private String title;
    private String description;
    private String email;
    private String status;
}
