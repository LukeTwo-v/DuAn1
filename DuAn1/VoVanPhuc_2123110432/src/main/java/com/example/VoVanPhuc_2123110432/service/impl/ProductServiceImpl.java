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
//lọc cate
    @Override
    public List<ProductResponse> getByCategory(Long categoryId) {
        return productRepository.findByCategory_Id(categoryId)
                .stream()
                .map(productMapper::toResponse)
                .collect(Collectors.toList());
    }
//lọc thuowgn hiệu
    @Override
    public List<ProductResponse> getByBrand(Long brandId) {
        return productRepository.findByBrand_Id(brandId).stream()
                .map(productMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductResponse> getAll() {
        return productRepository.findAll()
                .stream()
                .map(productMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProductResponse getById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        return productMapper.toResponse(product);
    }

    @Override
    public ProductResponse create(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        Brand brand = brandRepository.findById(request.getBrandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        Product product = Product.builder()
                .name(request.getName())
                .price(request.getPrice())
                .description(request.getDescription())
                .image(request.getImage())
                .stock(request.getStock())
                .category(category)
                .brand(brand)
                .build();

        productRepository.save(product);
        return productMapper.toResponse(product);
    }

    @Override
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        productMapper.updateEntity(product, request);
        productRepository.save(product);
        return productMapper.toResponse(product);
    }

    @Override
    public void delete(Long id) {
        productRepository.deleteById(id);
    }
}
