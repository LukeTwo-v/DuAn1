import { useEffect, useState } from "react";
import {
  getUserById,
  updateUser,
  uploadUserAvatar,
} from "../../../services/UserServices";
import { useParams, useNavigate } from "react-router-dom";

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    fullName: "",
    phone: "",
    address: "",
    avatar: "",
    role: "USER",
  });

  const [preview, setPreview] = useState("");

  // ✅ Load dữ liệu user
  useEffect(() => {
    getUserById(id)
      .then((data) => {
        setForm(data);
        setPreview(data.avatar ? data.avatar : "");
      })
      .catch(console.error);
  }, [id]);

  // ✅ Xử lý thay đổi text
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Upload ảnh và cập nhật preview
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const url = await uploadUserAvatar(file);
        const fullUrl = url.startsWith("/uploads")
          ? `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}${url}`
          : url;

        setForm((prev) => ({ ...prev, avatar: fullUrl }));
        setPreview(fullUrl);
      } catch (error) {
        console.error("Upload error:", error);
        alert("❌ Lỗi khi upload ảnh!");
      }
    }
  };

  // ✅ Gửi dữ liệu cập nhật
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(id, form);
      alert("✅ Cập nhật người dùng thành công!");
      navigate("/admin/user");
    } catch (error) {
      console.error("Update failed:", error);
      alert("❌ Lỗi khi cập nhật người dùng!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        ✏️ Chỉnh sửa người dùng
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Tên đăng nhập"
          required
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Email"
        />

        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Họ tên"
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Số điện thoại"
        />

        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Địa chỉ"
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Ảnh đại diện
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="block w-full text-sm text-gray-500 border border-gray-300 rounded-lg cursor-pointer"
          />

          {preview && (
            <img
              src={preview}
              alt="Avatar Preview"
              className="w-24 h-24 mt-3 rounded-full object-cover border shadow"
            />
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            💾 Lưu thay đổi
          </button>
        </div>
      </form>
    </div>
  );
}
