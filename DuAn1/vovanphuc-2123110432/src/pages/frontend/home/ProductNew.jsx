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

  // Lấy 4 sản phẩm mới nhất
  const newProducts = products.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        🆕 Sản phẩm mới nhất
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {newProducts.map((p) => (
          <Link
            key={p.id}
            to={`/san-pham/${p.id}`} // dẫn tới chi tiết sản phẩm
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={p.image || "https://via.placeholder.com/300x200"}
              alt={p.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-700">{p.name}</h3>
              <p className="text-blue-600 font-medium mt-1">
                {p.price?.toLocaleString()} ₫
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
