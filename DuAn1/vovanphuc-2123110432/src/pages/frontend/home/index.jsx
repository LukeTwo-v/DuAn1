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

  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  const handleSelectCategory = async (categoryId) => {
    setSelectedCategory(categoryId);
    const data = await getAllProducts(categoryId);
    setProducts(data);
  };

  return (
    <>
      <Slider />
      <CategoryList onSelect={handleSelectCategory} />

      <section className="max-w-7xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
          {selectedCategory ? "🎯 Sản phẩm theo danh mục" : "🆕 Sản phẩm mới nhất"}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <ProductSale />
      <BrandList />
    </>
  );
}
