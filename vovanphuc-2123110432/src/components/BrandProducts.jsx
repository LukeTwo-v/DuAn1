import React, { useEffect, useState } from "react";
import { getProductsByBrand } from "../services/ProductServices";
import ProductCard from "./ProductCard";

export default function BrandProducts({ brandId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!brandId) return;
    getProductsByBrand(brandId).then(setProducts).catch(console.error);
  }, [brandId]);

  if (!products.length) return <p className="text-gray-500">Không có sản phẩm nào.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
