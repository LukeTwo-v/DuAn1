package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.ContextRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ContextResponse;
import com.example.VoVanPhuc_2123110432.entity.Context;
import com.example.VoVanPhuc_2123110432.mapper.ContextMapper;
import com.example.VoVanPhuc_2123110432.repository.ContextRepository;
import com.example.VoVanPhuc_2123110432.service.ContextService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContextServiceImpl implements ContextService {

    private final ContextRepository contextRepository;
    private final ContextMapper contextMapper;

    @Override
    public List<ContextResponse> getAll() {
        return contextRepository.findAll().stream()
                .map(contextMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ContextResponse getById(Long id) {
        Context context = contextRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Context not found"));
        return contextMapper.toResponse(context);
    }

    @Override
    public ContextResponse create(ContextRequest req) {
        Context context = Context.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .email(req.getEmail())
                .status(Context.Status.valueOf(req.getStatus().toUpperCase()))
                .build();
        contextRepository.save(context);
        return contextMapper.toResponse(context);
    }

    @Override
    public ContextResponse update(Long id, ContextRequest req) {
        Context context = contextRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Context not found"));
        contextMapper.updateEntity(context, req);
        contextRepository.save(context);
        return contextMapper.toResponse(context);
    }

    @Override
    public void delete(Long id) {
        contextRepository.deleteById(id);
    }
}
