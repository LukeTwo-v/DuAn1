import React, { useEffect, useState } from "react";
import { getProductsByBrand } from "../services/ProductServices";

export default function BrandProducts({ brandId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (brandId) {
      getProductsByBrand(brandId)
        .then(setProducts)
        .catch(console.error);
    }
  }, [brandId]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {products.map(p => (
        <div key={p.id} className="bg-white p-3 rounded shadow hover:shadow-lg">
          <img src={p.image} alt={p.name} className="w-full h-32 object-cover mb-2 rounded"/>
          <h3 className="text-lg font-semibold">{p.name}</h3>
          <p className="text-green-600 font-bold">{p.price}₫</p>
        </div>
      ))}
    </div>
  );
}
