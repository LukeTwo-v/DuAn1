package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.BannerRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BannerResponse;
import com.example.VoVanPhuc_2123110432.service.BannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/banners")
@RequiredArgsConstructor
public class BannerController {

    private final BannerService bannerService;

    // 📜 CRUD
    @GetMapping
    public ResponseEntity<List<BannerResponse>> getAll() {
        return ResponseEntity.ok(bannerService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BannerResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(bannerService.getById(id));
    }

    @PostMapping
    public ResponseEntity<BannerResponse> create(@RequestBody BannerRequest req) {
        return ResponseEntity.ok(bannerService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BannerResponse> update(@PathVariable Long id, @RequestBody BannerRequest req) {
        return ResponseEntity.ok(bannerService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        bannerService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ Upload ảnh riêng
    @PostMapping("/upload")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        String imageUrl = bannerService.uploadImage(file);
        return ResponseEntity.ok(imageUrl);
    }
}
