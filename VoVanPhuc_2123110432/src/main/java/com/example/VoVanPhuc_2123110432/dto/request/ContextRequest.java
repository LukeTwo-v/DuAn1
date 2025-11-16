package com.example.VoVanPhuc_2123110432.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContextRequest {
    private String title;
    private String description;
    private String email;
    private String status; // PENDING, RESOLVED, REJECTED
}
