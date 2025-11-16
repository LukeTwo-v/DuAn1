package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.CategoryRequest;
import com.example.VoVanPhuc_2123110432.dto.response.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getAll();
    CategoryResponse getById(Long id);
    CategoryResponse create(CategoryRequest request);
    CategoryResponse update(Long id, CategoryRequest request);
    void delete(Long id);

    // ✅ thêm hàm upload ảnh
    String uploadImage(MultipartFile file);
}
