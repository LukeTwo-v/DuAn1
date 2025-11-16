import React, { useEffect, useState } from "react";
import { getAllBrands } from "../services/BrandServices";
import BrandProducts from "./BrandProducts";

export default function BrandList() {
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);

  useEffect(() => {
    getAllBrands().then(setBrands).catch(console.error);
  }, []);

  return (
    <section className="max-w-7xl mx-auto py-10 px-4 bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        🏷️ Thương hiệu
      </h2>

      <div className="flex gap-4 mb-6 overflow-x-auto">
        {brands.map((b) => (
          <button
            key={b.id}
            className={`px-3 py-1 rounded ${
              selectedBrand === b.id ? "bg-blue-600 text-white" : "bg-white border"
            }`}
            onClick={() => setSelectedBrand(b.id)}
          >
            {b.name}
          </button>
        ))}
      </div>

      {selectedBrand && <BrandProducts brandId={selectedBrand} />}
    </section>
  );
}
