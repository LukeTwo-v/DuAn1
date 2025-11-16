// src/pages/frontend/home/ProductNew.jsx
import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../../services/ProductServices";
import { Link } from "react-router-dom";

export default function ProductNew() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts()
      .then(setProducts)
      .catch(console.error);
  }, []);

  const newProducts = products.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        🆕 Sản phẩm mới nhất
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {newProducts.map((p) => {
          const hasDiscount = p.discount && p.discount > 0;
          const discountedPrice = hasDiscount
            ? p.price - p.price * (p.discount / 100)
            : p.price;

          return (
            <Link
              key={p.id}
              to={`/san-pham/${p.id}`}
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
