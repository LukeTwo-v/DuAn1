package com.example.VoVanPhuc_2123110432.service.impl;

import com.example.VoVanPhuc_2123110432.dto.request.ProductRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ProductResponse;
import com.example.VoVanPhuc_2123110432.entity.Brand;
import com.example.VoVanPhuc_2123110432.entity.Category;
import com.example.VoVanPhuc_2123110432.entity.Product;
import com.example.VoVanPhuc_2123110432.mapper.ProductMapper;
import com.example.VoVanPhuc_2123110432.repository.BrandRepository;
import com.example.VoVanPhuc_2123110432.repository.CategoryRepository;
import com.example.VoVanPhuc_2123110432.repository.ProductRepository;
import com.example.VoVanPhuc_2123110432.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;
    private final ProductMapper productMapper;

    @Override
    public List<ProductResponse> getByCategory(Long categoryId) {
        return productRepository.findByCategory_Id(categoryId)
                .stream().map(productMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public List<ProductResponse> getByBrand(Long brandId) {
        return productRepository.findByBrand_Id(brandId)
                .stream().map(productMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public List<ProductResponse> getAll() {
        return productRepository.findAll()
                .stream().map(productMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public ProductResponse getById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));
        return productMapper.toResponse(product);
    }

    @Override
    public ProductResponse create(ProductRequest request) {
        if (request.getPrice() == null || request.getPrice() < 1000) {
            throw new IllegalArgumentException("Giá sản phẩm phải >= 1000đ");
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy danh mục"));
        Brand brand = brandRepository.findById(request.getBrandId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thương hiệu"));

        Product product = Product.builder()
                .name(request.getName())
                .price(request.getPrice())
                .description(request.getDescription())
                .image(request.getImage())
                .stock(request.getStock())
                .discount(request.getDiscount() != null ? request.getDiscount() : 0.0) // ✅ giảm giá
                .category(category)
                .brand(brand)
                .build();

        productRepository.save(product);
        return productMapper.toResponse(product);
    }

    @Override
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));

        if (request.getPrice() != null && request.getPrice() < 1000) {
            throw new IllegalArgumentException("Giá sản phẩm phải >= 1000đ");
        }

        productMapper.updateEntity(product, request);
        productRepository.save(product);
        return productMapper.toResponse(product);
    }

    @Override
    public void delete(Long id) {
        productRepository.deleteById(id);
    }
}
