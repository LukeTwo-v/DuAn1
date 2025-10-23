import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (product?.id) {
      navigate(`/san-pham/${product.id}`, { state: { product } });
    }
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
    >
      <img
        src={product.image || "https://via.placeholder.com/300x200"}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-blue-600 font-bold">
          {product.price?.toLocaleString()} ₫
        </p>
      </div>
    </div>
  );
}
