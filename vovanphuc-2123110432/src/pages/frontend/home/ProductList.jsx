// src/pages/frontend/home/ProductList.jsx
import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../../services/ProductServices";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts()
      .then((res) => setProducts(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-600">Đang tải sản phẩm...</div>;
  if (!products.length) return <div className="text-center py-20 text-gray-500">Chưa có sản phẩm nào</div>;

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        🛍️ Tất cả sản phẩm
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => {
          const hasDiscount = p.discount && p.discount > 0;
          const discountedPrice = hasDiscount ? p.price * (1 - p.discount / 100) : p.price;

          return (
            <div
              key={p.id}
              className="relative bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100"
            >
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

                {hasDiscount ? (
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-red-600 font-medium">{discountedPrice.toLocaleString()} ₫</p>
                    <span className="text-sm text-gray-400 line-through">{p.price.toLocaleString()} ₫</span>
                  </div>
                ) : (
                  <p className="text-blue-600 font-medium mt-1">{p.price?.toLocaleString()} ₫</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
