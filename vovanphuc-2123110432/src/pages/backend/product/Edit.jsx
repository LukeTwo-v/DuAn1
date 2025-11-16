import React, { useEffect, useState } from "react";
import {
  getProductById,
  updateProduct,
  uploadProductImage,
} from "../../../services/ProductServices";
import { getAllCategories } from "../../../services/CategoryServices";
import { getAllBrands } from "../../../services/BrandServices";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    discount: 0,
    description: "",
    categoryId: "",
    brandId: "",
    image: "",
  });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productData, categoryData, brandData] = await Promise.all([
          getProductById(id),
          getAllCategories(),
          getAllBrands(),
        ]);

        setForm({
          name: productData.name || "",
          price: productData.price || "",
          discount: productData.discount || 0,
          description: productData.description || "",
          categoryId: productData.categoryId?.toString() || "",
          brandId: productData.brandId?.toString() || "",
          image: productData.image || "",
        });

        setPreview(productData.image || null);
        setCategories(categoryData);
        setBrands(brandData);
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const url = await uploadProductImage(file);
      setForm({ ...form, image: url });
    } catch (err) {
      console.error("Upload failed:", err);
      alert("❌ Tải ảnh thất bại!");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(id, form);
      alert("✅ Cập nhật sản phẩm thành công!");
      navigate("/admin/product");
    } catch (error) {
      alert("❌ Lỗi khi cập nhật sản phẩm!");
      console.error(error);
    }
  };

  if (loading) {
    return <div className="text-center py-10 text-gray-500">Đang tải dữ liệu sản phẩm...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 mt-10 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 border-b pb-3">
        ✏️ Chỉnh sửa sản phẩm
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Tên */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Tên sản phẩm</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Nhập tên sản phẩm"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Giá */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Giá</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
            placeholder="Nhập giá sản phẩm"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Giảm giá */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Giảm giá (%)</label>
          <input
            name="discount"
            type="number"
            min="0"
            max="100"
            value={form.discount}
            onChange={handleChange}
            placeholder="Nhập % giảm giá (0-100)"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Mô tả</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Mô tả sản phẩm..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Danh mục */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Danh mục</label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Thương hiệu */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Thương hiệu</label>
          <select
            name="brandId"
            value={form.brandId}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          >
            <option value="">-- Chọn thương hiệu --</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Ảnh */}
        <div>
          <label className="block mb-1 font-medium text-gray-600">Ảnh sản phẩm</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
          {uploading && <p className="text-sm text-gray-500 mt-2">Đang tải ảnh...</p>}
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-3 w-32 h-32 object-cover rounded-lg border hover:scale-105 transition-transform"
            />
          )}
        </div>

        {/* Nút */}
        <div className="flex justify-end space-x-3 pt-3">
          <button
            type="button"
            onClick={() => navigate("/admin/product")}
            className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg transition"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow"
          >
            💾 Lưu thay đổi
          </button>
        </div>
      </form>
    </div>
  );
}
