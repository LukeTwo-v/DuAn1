package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.ContextRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ContextResponse;
import com.example.VoVanPhuc_2123110432.entity.Context;
import org.springframework.stereotype.Component;

@Component
public class ContextMapper {
    public ContextResponse toResponse(Context context) {
        return ContextResponse.builder()
                .id(context.getId())
                .title(context.getTitle())
                .description(context.getDescription())
                .email(context.getEmail())
                .status(context.getStatus().name())
                .build();
    }

    public void updateEntity(Context context, ContextRequest req) {
        context.setTitle(req.getTitle());
        context.setDescription(req.getDescription());
        context.setEmail(req.getEmail());
        context.setStatus(Context.Status.valueOf(req.getStatus().toUpperCase()));
    }
}
