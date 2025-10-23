import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { getProductById } from "../../../services/ProductServices";
import { FaShoppingCart } from "react-icons/fa";

export default function ProductDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product); // Nếu đã có state thì không loading

  useEffect(() => {
    // Nếu đã có product từ state thì không fetch nữa
    if (product) return;

    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Error loading product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, product]);

  if (loading) {
    return <div className="text-center py-20 text-gray-600">Đang tải sản phẩm...</div>;
  }

  if (!product || product.id === null || product.id === undefined) {
    return <div className="text-center py-20 text-red-500">Không tìm thấy sản phẩm.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-lg shadow-lg">
        <div className="flex justify-center items-center">
          <img
            src={product.image || "https://via.placeholder.com/400x400"}
            alt={product.name}
            className="rounded-lg shadow w-full max-w-md object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-3">{product.name}</h1>
          <div className="flex items-center mb-3">
            <p className="text-2xl text-blue-600 font-bold">{product.price?.toLocaleString()} ₫</p>
            {product.discount > 0 && (
              <span className="ml-3 text-gray-500 line-through">
                {(product.price / (1 - product.discount / 100))?.toLocaleString()} ₫
              </span>
            )}
          </div>
          {product.discount > 0 && (
            <div className="text-red-600 font-semibold mb-4">🔥 Giảm {product.discount}%</div>
          )}
          <p className="text-gray-700 mb-6 leading-relaxed">
            {product.description || "Sản phẩm chưa có mô tả chi tiết."}
          </p>
          {product.categoryName && product.brandName && (
            <div className="mb-4 text-gray-700">
              Danh mục: <span className="font-semibold">{product.categoryName}</span> | 
              Thương hiệu: <span className="font-semibold">{product.brandName}</span>
            </div>
          )}
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition">
            <FaShoppingCart /> Thêm vào giỏ hàng
          </button>
        </div>
      </div>
      {product.detail && (
        <div className="mt-10 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">📝 Chi tiết sản phẩm</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{product.detail}</p>
        </div>
      )}
    </div>
  );
}
