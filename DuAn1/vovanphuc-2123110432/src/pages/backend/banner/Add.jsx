import React, { useState } from "react";
import { createBanner, uploadBannerImage } from "../../../services/BannerServices";
import { useNavigate } from "react-router-dom";

const BannerAdd = () => {
  const [form, setForm] = useState({ title: "", link: "", image: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setLoading(true);
      try {
        const imageUrl = await uploadBannerImage(file);
        setForm({ ...form, image: imageUrl });
      } catch (error) {
        console.error(error);
        alert("❌ Upload ảnh thất bại");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createBanner(form);
      alert("🎉 Thêm banner thành công!");
      navigate("/admin/banner");
    } catch (error) {
      console.error(error);
      alert("❌ Lỗi khi tạo banner");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h3 className="text-2xl font-bold text-green-600 mb-6">➕ Thêm Banner</h3>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow space-y-4"
      >
        <div>
          <label className="block font-medium mb-1">Tiêu đề</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nhập tiêu đề banner"
            required
            className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Liên kết</label>
          <input
            type="text"
            name="link"
            value={form.link}
            onChange={handleChange}
            placeholder="Nhập link liên kết"
            className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Ảnh banner</label>
          <input
            type="file"
            onChange={handleUpload}
            accept="image/*"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-blue-500 file:text-white hover:file:bg-blue-600"
          />
          {loading && <p className="text-blue-500 mt-2">Đang tải ảnh...</p>}
          {form.image && (
            <div className="mt-3">
              <img
                src={form.image}
                alt="preview"
                className="w-64 h-40 object-cover rounded border"
                onError={(e) => (e.target.src = "/no-image.png")}
              />
            </div>
          )}
        </div>

        <div className="flex justify-between mt-4">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            💾 Lưu Banner
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/banner")}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
          >
            🔙 Quay lại
          </button>
        </div>
      </form>
    </div>
  );
};

export default BannerAdd;
