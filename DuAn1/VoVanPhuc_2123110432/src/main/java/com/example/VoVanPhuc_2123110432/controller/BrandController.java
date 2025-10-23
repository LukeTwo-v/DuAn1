package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.BrandRequest;
import com.example.VoVanPhuc_2123110432.dto.response.BrandResponse;
import com.example.VoVanPhuc_2123110432.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/brands")
@RequiredArgsConstructor
public class BrandController {

    private final BrandService brandService;

    @GetMapping
    public ResponseEntity<List<BrandResponse>> getAll() {
        return ResponseEntity.ok(brandService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BrandResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(brandService.getById(id));
    }

    @PostMapping
    public ResponseEntity<BrandResponse> create(@RequestBody BrandRequest req) {
        return ResponseEntity.ok(brandService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BrandResponse> update(@PathVariable Long id, @RequestBody BrandRequest req) {
        return ResponseEntity.ok(brandService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        brandService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ Upload logo riêng
    @PostMapping("/upload")
    public ResponseEntity<String> uploadLogo(@RequestParam("file") MultipartFile file) {
        String logoUrl = brandService.uploadLogo(file);
        return ResponseEntity.ok(logoUrl);
    }
}
