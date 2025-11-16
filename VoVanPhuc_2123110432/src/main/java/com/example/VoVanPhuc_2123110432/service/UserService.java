package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.UserRequest;
import com.example.VoVanPhuc_2123110432.dto.response.UserResponse;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface UserService {
    List<UserResponse> getAll();
    UserResponse getById(Long id);
    UserResponse create(UserRequest req);
    UserResponse update(Long id, UserRequest req);
    void delete(Long id);
    String uploadAvatar(MultipartFile file);
    UserResponse findByEmail(String email);
    
}
