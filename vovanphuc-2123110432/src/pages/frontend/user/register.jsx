import React, { useState } from "react";
import { registerUser, uploadUserAvatar } from "../../../services/UserServices";
import UserAddressMap from "../../../services/UserAddressMap.jsx";

export default function RegisterForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    fullName: "",
    phone: "",
    address: "",
    avatar: "",
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let avatarUrl = form.avatar;

      // Upload avatar nếu có file
      if (avatarFile) {
        avatarUrl = await uploadUserAvatar(avatarFile);
      }

      await registerUser({ ...form, avatar: avatarUrl });
      alert("Đăng ký thành công!");
      setForm({
        username: "",
        email: "",
        password: "",
        fullName: "",
        phone: "",
        address: "",
        avatar: "",
      });
      setAvatarFile(null);
    } catch (err) {
      setError(err.response?.data || err.message || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Đăng ký tài khoản</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border px-3 py-2 rounded"
        />

        {/* Map chọn địa chỉ */}
        <label className="block font-medium">Chọn địa chỉ trên bản đồ:</label>
        <UserAddressMap form={form} setForm={setForm} />

        <input
          type="text"
          placeholder="Địa chỉ chi tiết"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full border px-3 py-2 rounded mt-2"
        />

        {/* Upload avatar */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setAvatarFile(e.target.files[0])}
          className="w-full"
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {loading ? "Đang gửi..." : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}
