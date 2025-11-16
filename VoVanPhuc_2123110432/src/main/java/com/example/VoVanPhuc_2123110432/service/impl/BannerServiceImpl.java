package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.BannerRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BannerResponse;
import com.example.VoVanPhuc_2123110432.entity.Banner;
import com.example.VoVanPhuc_2123110432.mapper.BannerMapper;
import com.example.VoVanPhuc_2123110432.repository.BannerRepository;
import com.example.VoVanPhuc_2123110432.service.BannerService;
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
public class BannerServiceImpl implements BannerService {

    private final BannerRepository bannerRepository;
    private final BannerMapper bannerMapper;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public List<BannerResponse> getAll() {
        return bannerRepository.findAll().stream()
                .map(bannerMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public BannerResponse getById(Long id) {
        Banner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Banner not found"));
        return bannerMapper.toResponse(banner);
    }

    @Override
    public BannerResponse create(BannerRequest req) {
        Banner banner = Banner.builder()
                .title(req.getTitle())
                .image(req.getImage())
                .link(req.getLink())
                .position(Banner.Position.valueOf(req.getPosition().toUpperCase()))
                .status(Banner.Status.valueOf(req.getStatus().toUpperCase()))
                .build();
        bannerRepository.save(banner);
        return bannerMapper.toResponse(banner);
    }

    @Override
    public BannerResponse update(Long id, BannerRequest req) {
        Banner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Banner not found"));
        bannerMapper.updateEntity(banner, req);
        bannerRepository.save(banner);
        return bannerMapper.toResponse(banner);
    }

    @Override
    public void delete(Long id) {
        bannerRepository.deleteById(id);
    }

    // ✅ upload ảnh
    @Override
    public String uploadImage(MultipartFile file) {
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
