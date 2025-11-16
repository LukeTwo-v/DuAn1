package com.example.VoVanPhuc_2123110432.controller;

import com.example.VoVanPhuc_2123110432.dto.request.ContextRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ContextResponse;
import com.example.VoVanPhuc_2123110432.service.ContextService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/contexts")
@RequiredArgsConstructor
public class ContextController {

    private final ContextService contextService;

    @GetMapping
    public ResponseEntity<List<ContextResponse>> getAll() {
        return ResponseEntity.ok(contextService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContextResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(contextService.getById(id));
    }

    @PostMapping
    public ResponseEntity<ContextResponse> create(@RequestBody ContextRequest req) {
        return ResponseEntity.ok(contextService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ContextResponse> update(@PathVariable Long id, @RequestBody ContextRequest req) {
        return ResponseEntity.ok(contextService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contextService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
