package com.example.VoVanPhuc_2123110432.repository;

import com.example.VoVanPhuc_2123110432.entity.CartItem;
import com.example.VoVanPhuc_2123110432.entity.User;
import com.example.VoVanPhuc_2123110432.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUser(User user);
    Optional<CartItem> findByUserAndProduct(User user, Product product);
}
