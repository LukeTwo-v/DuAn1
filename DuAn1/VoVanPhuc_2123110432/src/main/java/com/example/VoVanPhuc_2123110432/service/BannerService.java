package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.BannerRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BannerResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
//xử lý logic nghiệp vụ, tương tác repository, map entity ↔ DTO
public interface BannerService {
    List<BannerResponse> getAll();
    BannerResponse getById(Long id);
    BannerResponse create(BannerRequest request);
    BannerResponse update(Long id, BannerRequest request);
    void delete(Long id);

    // ✅ thêm hàm upload ảnh
    String uploadImage(MultipartFile file);
}
