package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.ContextRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ContextResponse;
import java.util.List;

public interface ContextService {
    List<ContextResponse> getAll();
    ContextResponse getById(Long id);
    ContextResponse create(ContextRequest request);
    ContextResponse update(Long id, ContextRequest request);
    void delete(Long id);
}
