package com.example.VoVanPhuc_2123110432.repository;

import com.example.VoVanPhuc_2123110432.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
