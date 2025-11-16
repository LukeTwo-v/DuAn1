import React, { useEffect, useState } from "react";
import { getCategoryById, updateCategory, uploadCategoryImage } from "../../../services/CategoryServices";
import { useNavigate, useParams } from "react-router-dom";

export default function CategoryEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const data = await getCategoryById(id);
        setName(data.name);
        setImage(data.image);
        setPreview(data.image);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCategory();
  }, [id]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      const url = await uploadCategoryImage(file);
      setImage(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateCategory(id, { name, image });
      alert("✅ Cập nhật danh mục thành công!");
      navigate("/admin/category");
    } catch (error) {
      console.error(error);
      alert("❌ Lỗi khi cập nhật danh mục");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Chỉnh sửa danh mục</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Tên danh mục</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Ảnh danh mục</label>
            <input type="file" onChange={handleFileChange} className="w-full" />
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-32 h-32 object-cover rounded-lg mt-3 border"
              />
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Cập nhật
          </button>
        </form>
      </div>
    </div>
  );
}
