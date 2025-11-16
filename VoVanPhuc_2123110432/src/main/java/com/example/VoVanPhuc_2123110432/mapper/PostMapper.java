package com.example.VoVanPhuc_2123110432.mapper;

import com.example.VoVanPhuc_2123110432.dto.request.PostRequest;
import com.example.VoVanPhuc_2123110432.dto.response.PostResponse;
import com.example.VoVanPhuc_2123110432.entity.Post;
import org.springframework.stereotype.Component;

@Component
public class PostMapper {

    public PostResponse toResponse(Post post) {
        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .image(post.getImage())
                .status(post.getStatus().name())
                .build();
    }

    public void updateEntity(Post post, PostRequest req) {
        post.setTitle(req.getTitle());
        post.setContent(req.getContent());
        post.setImage(req.getImage());
        post.setStatus(Post.Status.valueOf(req.getStatus().toUpperCase()));
    }
}
