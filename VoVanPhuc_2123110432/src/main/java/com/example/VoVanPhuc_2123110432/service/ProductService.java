package com.example.VoVanPhuc_2123110432.service;

import com.example.VoVanPhuc_2123110432.dto.request.ProductRequest;
import com.example.VoVanPhuc_2123110432.dto.response.ProductResponse;
import java.util.List;

public interface ProductService {
    List<ProductResponse> getAll();
    List<ProductResponse> getByCategory(Long categoryId);//lọc danh mục 
    List<ProductResponse> getByBrand(Long brandId);//lọc thương hiệu
    ProductResponse getById(Long id);
    ProductResponse create(ProductRequest request);
    ProductResponse update(Long id, ProductRequest request);
    void delete(Long id);
}
