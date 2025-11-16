package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.BrandRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BrandResponse;
import com.example.VoVanPhuc_2123110432.entity.Brand;
import org.springframework.stereotype.Component;

@Component
public class BrandMapper {
    public BrandResponse toResponse(Brand brand) {
        return BrandResponse.builder()
                .id(brand.getId())
                .name(brand.getName())
                .description(brand.getDescription())
                .logo(brand.getLogo())
                .build();
    }

    public void updateEntity(Brand brand, BrandRequest req) {
        brand.setName(req.getName());
        brand.setDescription(req.getDescription());
        brand.setLogo(req.getLogo());
    }
}
 
    
