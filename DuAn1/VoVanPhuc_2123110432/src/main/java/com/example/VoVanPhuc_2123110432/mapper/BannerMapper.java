package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.BannerRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BannerResponse;
import com.example.VoVanPhuc_2123110432.entity.Banner;
import org.springframework.stereotype.Component;
//Chức năng: map entity ↔ DTO.
@Component
public class BannerMapper {
    public BannerResponse toResponse(Banner banner) {
        return BannerResponse.builder()
                .id(banner.getId())
                .title(banner.getTitle())
                .image(banner.getImage())
                .link(banner.getLink())
                .position(banner.getPosition().name())
                .status(banner.getStatus().name())
                .build();
    }

    public void updateEntity(Banner banner, BannerRequest req) {
        banner.setTitle(req.getTitle());
        banner.setImage(req.getImage());
        banner.setLink(req.getLink());
        banner.setPosition(Banner.Position.valueOf(req.getPosition().toUpperCase()));
        banner.setStatus(Banner.Status.valueOf(req.getStatus().toUpperCase()));
    }
}
