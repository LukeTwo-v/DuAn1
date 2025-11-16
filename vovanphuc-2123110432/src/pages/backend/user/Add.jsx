import { useState } from "react";
import { createUser, uploadUserAvatar } from "../../../services/UserServices";
import { useNavigate } from "react-router-dom";

export default function UserAdd() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    fullName: "",
    phone: "",
    address: "",
    avatar: "",
    role: "USER",
  });
  const [preview, setPreview] = useState("");

  // ✅ Xử lý thay đổi input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Upload ảnh và hiển thị preview
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const url = await uploadUserAvatar(file);

      // Nếu backend trả "/uploads/...", tự nối baseURL
      const fullUrl = url.startsWith("/uploads")
        ? `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}${url}`
        : url;

      setForm((prev) => ({ ...prev, avatar: fullUrl }));
      setPreview(fullUrl);
    } catch (err) {
      console.error("Upload error:", err);
      alert("❌ Lỗi khi upload ảnh!");
    }
  };

  // ✅ Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUser(form);
      alert("✅ Thêm người dùng thành công!");
      navigate("/admin/user");
    } catch (err) {
      console.error("Create user failed:", err);
      alert("❌ Lỗi khi thêm người dùng!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        ➕ Thêm người dùng mới
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="username"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Tên đăng nhập"
          required
        />
        <input
          name="password"
          type="password"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Mật khẩu"
          required
        />
        <input
          name="email"
          type="email"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Email"
        />
        <input
          name="fullName"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Họ tên"
        />
        <input
          name="phone"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Số điện thoại"
        />
        <input
          name="address"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
          placeholder="Địa chỉ"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full border p-2 rounded-lg"
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        {/* Upload ảnh */}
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

        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          💾 Lưu người dùng
        </button>
      </form>
    </div>
  );
}
