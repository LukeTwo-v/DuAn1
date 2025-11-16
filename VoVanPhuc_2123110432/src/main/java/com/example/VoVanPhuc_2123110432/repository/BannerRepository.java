package com.example.VoVanPhuc_2123110432.repository;

import com.example.VoVanPhuc_2123110432.entity.Banner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BannerRepository extends JpaRepository<Banner, Long> {
}
