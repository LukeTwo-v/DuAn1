package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.BrandRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BrandResponse;
import com.example.VoVanPhuc_2123110432.entity.Brand;
import com.example.VoVanPhuc_2123110432.mapper.BrandMapper;
import com.example.VoVanPhuc_2123110432.repository.BrandRepository;
import com.example.VoVanPhuc_2123110432.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BrandServiceImpl implements BrandService {

    private final BrandRepository brandRepository;
    private final BrandMapper brandMapper;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public List<BrandResponse> getAll() {
        return brandRepository.findAll().stream()
                .map(brandMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public BrandResponse getById(Long id) {
        Brand brand = brandRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        return brandMapper.toResponse(brand);
    }

    @Override
    public BrandResponse create(BrandRequest req) {
        Brand brand = Brand.builder()
                .name(req.getName())
                .description(req.getDescription())
                .logo(req.getLogo())
                .build();
        brandRepository.save(brand);
        return brandMapper.toResponse(brand);
    }

    @Override
    public BrandResponse update(Long id, BrandRequest req) {
        Brand brand = brandRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        brandMapper.updateEntity(brand, req);
        brandRepository.save(brand);
        return brandMapper.toResponse(brand);
    }

    @Override
    public void delete(Long id) {
        brandRepository.deleteById(id);
    }

    // ✅ upload logo
    @Override
    public String uploadLogo(MultipartFile file) {
        try {
            if (file.isEmpty()) {
                throw new RuntimeException("File is empty");
            }

            // Tạo tên file ngẫu nhiên
            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

            // Đảm bảo thư mục upload tồn tại
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Lưu file
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Trả về đường dẫn public
            return "/uploads/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Upload failed: " + e.getMessage());
        }
    }
}
