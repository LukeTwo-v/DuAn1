// src/pages/frontend/home/CategoryList.jsx
import React, { useEffect, useState } from "react";
import { getAllCategories } from "../../../services/CategoryServices";

export default function CategoryList({ onSelect }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllCategories().then(setCategories).catch(console.error);
  }, []);

  return (
    <section className="max-w-7xl mx-auto py-10 px-4 bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-green-600 pl-3">
        📚 Danh mục sản phẩm
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <div
            key={c.id}
            onClick={() => onSelect && onSelect(c.id)}
            className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition flex flex-col items-center justify-center border cursor-pointer hover:border-green-600"
          >
            <img
              src={c.image || "https://via.placeholder.com/100"}
              alt={c.name}
              className="w-20 h-20 object-cover rounded-full mb-3"
            />
            <h3 className="text-lg font-semibold text-gray-700">{c.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
