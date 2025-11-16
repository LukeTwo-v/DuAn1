import React, { useState, useEffect } from "react";
import Slider from "./Slider";
import ProductSale from "./ProductSale";
import CategoryList from "./CategoryList";
import BrandList from "../../../components/BrandList";
import ProductCard from "../../../components/ProductCard";
import { getAllProducts } from "../../../services/ProductServices";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (categoryId = null) => {
    setLoading(true);
    try {
      const data = await getAllProducts(categoryId);
      setProducts(data);
    } catch (err) {
      console.error("❌ Lỗi tải sản phẩm:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    fetchProducts(categoryId);
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* 🎞️ Banner trượt */}
      <div className="relative">
        <Slider />

      </div>
      {/* 🏷️ Thương hiệu */}
      <section className="max-w-7xl mx-auto py-10 px-4">

        <BrandList />
      </section>
      {/* 🧭 Danh mục */}
      <section className="max-w-7xl mx-auto py-10 px-4">
        <CategoryList onSelect={handleSelectCategory} />
      </section>

      {/* 💧 Sản phẩm */}
      <section className="max-w-7xl mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-l-4 border-blue-600 pl-3">
            {selectedCategory ? "🎯 Sản phẩm theo danh mục" : "🆕 Sản phẩm mới nhất"}
          </h2>
          <button
            onClick={() => handleSelectCategory(null)}
            className="text-blue-600 hover:underline text-sm"
          >
            Xem tất cả
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500 text-lg animate-pulse">
            Đang tải sản phẩm...
          </div>
        ) : products.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="transform hover:-translate-y-2 transition duration-300"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-600 py-10">
            Không có sản phẩm nào trong danh mục này 😔
          </div>
        )}
      </section>

      {/* 🔥 Sản phẩm giảm giá */}
      <section className="max-w-7xl mx-auto py-10 px-4">
      
        <ProductSale />
      </section>


    </div>
  );
}
