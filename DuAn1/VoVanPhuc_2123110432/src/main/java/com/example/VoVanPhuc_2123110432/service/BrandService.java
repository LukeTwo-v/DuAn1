package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.BrandRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BrandResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface BrandService {
    List<BrandResponse> getAll();
    BrandResponse getById(Long id);
    BrandResponse create(BrandRequest request);
    BrandResponse update(Long id, BrandRequest request);
    void delete(Long id);

    // ✅ thêm hàm upload logo
    String uploadLogo(MultipartFile file);
}
