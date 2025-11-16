import React, { useEffect, useState } from "react";
import { getAllBrands, deleteBrand } from "../../../services/BrandServices";
import { Link } from "react-router-dom";

export default function BrandList() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBrands = async () => {
    try {
      const data = await getAllBrands();
      setBrands(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa thương hiệu này không?")) {
      try {
        await deleteBrand(id);
        fetchBrands();
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) return <p className="text-center py-10">Đang tải...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Danh sách thương hiệu</h2>
          <Link
            to="/admin/brand/add"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            + Thêm thương hiệu
          </Link>
        </div>

        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3 text-left">#</th>
              <th className="border p-3 text-left">Tên thương hiệu</th>
              <th className="border p-3 text-center">Logo</th>
              <th className="border p-3 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((brand, index) => (
              <tr key={brand.id} className="hover:bg-gray-50">
                <td className="border p-3">{index + 1}</td>
                <td className="border p-3">{brand.name}</td>
                <td className="border p-3 text-center">
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-16 h-16 object-cover mx-auto rounded-lg border"
                    />
                  ) : (
                    <span className="text-gray-400 italic">Không có logo</span>
                  )}
                </td>
                <td className="border p-3 text-center">
                  <Link
                    to={`/admin/brand/edit/${brand.id}`}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => handleDelete(brand.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
