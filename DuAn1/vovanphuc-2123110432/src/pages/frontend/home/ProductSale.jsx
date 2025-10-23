// src/pages/frontend/home/ProductSale.jsx
import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../../services/ProductServices";

export default function ProductSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then(setProducts).catch(console.error);
  }, []);

  const saleProducts = products.filter((p) => p.discount > 0).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto py-10 px-4 bg-white">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-red-500 pl-3">
        🔥 Sản phẩm khuyến mãi
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {saleProducts.map((p) => (
          <div
            key={p.id}
            className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100"
          >
            <img
              src={p.image || "https://via.placeholder.com/300x200"}
              alt={p.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-700">{p.name}</h3>
              <p className="text-red-600 font-medium mt-1">
                {p.price?.toLocaleString()} ₫
              </p>
              <span className="text-sm text-gray-400 line-through ml-2">
                {(p.price / (1 - p.discount / 100))?.toLocaleString()} ₫
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
