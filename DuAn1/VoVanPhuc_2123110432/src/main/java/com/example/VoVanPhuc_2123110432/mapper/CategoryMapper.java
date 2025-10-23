package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.CategoryRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CategoryResponse;
import com.example.VoVanPhuc_2123110432.entity.Category;
import org.springframework.stereotype.Component;

@Component
public class CategoryMapper {

    public CategoryResponse toResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .image(category.getImage())
                .build();
    }

    public void updateEntity(Category category, CategoryRequest req) {
        category.setName(req.getName());
        category.setDescription(req.getDescription());
        category.setImage(req.getImage());
    }
}
