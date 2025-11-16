// src/pages/frontend/home/ProductList.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../../../services/ProductServices";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts(); // API có token tự động
        setProducts(data);
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center py-10">Đang tải sản phẩm...</p>;
  if (!products.length) return <p className="text-center py-10">Không có sản phẩm nào.</p>;

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        🛍️ Tất cả sản phẩm
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => {
          const hasDiscount = p.discount && p.discount > 0;
          const discountedPrice = hasDiscount
            ? p.price - p.price * (p.discount / 100)
            : p.price;

          return (
            <Link
              key={p.id}
              to={`/san-pham/${p.id}`} // Link đến trang chi tiết sản phẩm
              className="relative bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              {/* Badge giảm giá */}
              {hasDiscount && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  -{p.discount}%
                </div>
              )}

              <img
                src={p.image || "https://via.placeholder.com/300x200"}
                alt={p.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-gray-700">{p.name}</h3>

                {/* Hiển thị giá */}
                {hasDiscount ? (
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-red-600 font-medium">
                      {discountedPrice.toLocaleString()} ₫
                    </p>
                    <span className="text-sm text-gray-400 line-through">
                      {p.price.toLocaleString()} ₫
                    </span>
                  </div>
                ) : (
                  <p className="text-blue-600 font-medium mt-1">
                    {p.price?.toLocaleString()} ₫
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
