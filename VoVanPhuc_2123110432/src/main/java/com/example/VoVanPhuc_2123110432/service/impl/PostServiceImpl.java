package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.PostRequest;
import com.example.VoVanPhuc_2123110432.dto.response.PostResponse;
import com.example.VoVanPhuc_2123110432.entity.Post;
import com.example.VoVanPhuc_2123110432.mapper.PostMapper;
import com.example.VoVanPhuc_2123110432.repository.PostRepository;
import com.example.VoVanPhuc_2123110432.service.PostService;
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
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final PostMapper postMapper;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public List<PostResponse> getAll() {
        return postRepository.findAll().stream()
                .map(postMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PostResponse getById(Long id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        return postMapper.toResponse(post);
    }

    @Override
    public PostResponse create(PostRequest req) {
        Post post = Post.builder()
                .title(req.getTitle())
                .content(req.getContent())
                .image(req.getImage())
                .status(Post.Status.valueOf(req.getStatus().toUpperCase()))
                .build();
        postRepository.save(post);
        return postMapper.toResponse(post);
    }

    @Override
    public PostResponse update(Long id, PostRequest req) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        postMapper.updateEntity(post, req);
        postRepository.save(post);
        return postMapper.toResponse(post);
    }

    @Override
    public void delete(Long id) {
        postRepository.deleteById(id);
    }

    @Override
    public String uploadImage(MultipartFile file) {
        try {
            if (file.isEmpty()) throw new RuntimeException("File is empty");

            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            return "/uploads/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Upload failed: " + e.getMessage());
        }
    }
}
