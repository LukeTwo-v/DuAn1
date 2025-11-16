package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.PostRequest;
import com.example.VoVanPhuc_2123110432.dto.response.PostResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface PostService {
    List<PostResponse> getAll();
    PostResponse getById(Long id);
    PostResponse create(PostRequest request);
    PostResponse update(Long id, PostRequest request);
    void delete(Long id);
    String uploadImage(MultipartFile file);
}
