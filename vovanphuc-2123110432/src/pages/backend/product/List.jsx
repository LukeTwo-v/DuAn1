import React, { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../../../services/ProductServices";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Lỗi tải sản phẩm:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      await deleteProduct(id);
      fetchProducts();
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-700">Danh sách sản phẩm</h1>
        <button
          onClick={() => navigate("/admin/product/add")}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
        >
          ➕ Thêm sản phẩm
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full text-sm text-left text-gray-600">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Ảnh</th>
              <th className="px-4 py-3">Tên</th>
              <th className="px-4 py-3">Giá</th>
              <th className="px-4 py-3">Danh mục</th>
              <th className="px-4 py-3">Thương hiệu</th>
              <th className="px-4 py-3 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400">Không có ảnh</span>
                  )}
                </td>
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3 text-green-600 font-semibold">
                  {p.discount > 0 ? (
                    <>
                      <span className="line-through text-red-500 mr-1">
                        {p.price.toLocaleString()}₫
                      </span>
                      <span>
                        {(p.price * (1 - p.discount / 100)).toLocaleString()}₫
                      </span>
                    </>
                  ) : (
                    <span>{p.price.toLocaleString()}₫</span>
                  )}
                </td>
                <td className="px-4 py-3">{p.categoryName || "—"}</td>
                <td className="px-4 py-3">{p.brandName || "—"}</td>
                <td className="px-4 py-3 text-center space-x-2">
                  <button
                    onClick={() => navigate(`/admin/product/edit/${p.id}`)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  Không có sản phẩm nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
