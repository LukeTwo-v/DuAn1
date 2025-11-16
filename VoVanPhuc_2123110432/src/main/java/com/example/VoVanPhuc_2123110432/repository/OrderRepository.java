package com.example.VoVanPhuc_2123110432.repository;

import com.example.VoVanPhuc_2123110432.entity.Order;
import com.example.VoVanPhuc_2123110432.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
}
