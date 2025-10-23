package com.example.VoVanPhuc_2123110432.repository;

import com.example.VoVanPhuc_2123110432.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
}
