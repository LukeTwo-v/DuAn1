import React, { useEffect, useState } from "react";
import { getBrandById, updateBrand, uploadBrandLogo } from "../../../services/BrandServices";
import { useNavigate, useParams } from "react-router-dom";

export default function BrandEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const data = await getBrandById(id);
        setName(data.name);
        setLogo(data.logo);
        setPreview(data.logo);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBrand();
  }, [id]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      const url = await uploadBrandLogo(file);
      setLogo(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateBrand(id, { name, logo });
      alert("✅ Cập nhật thương hiệu thành công!");
      navigate("/admin/brand");
    } catch (error) {
      console.error(error);
      alert("❌ Lỗi khi cập nhật thương hiệu");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Chỉnh sửa thương hiệu</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Tên thương hiệu</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Logo</label>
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
