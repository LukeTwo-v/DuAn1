import React, { useState } from "react";
import { Link } from "react-router-dom";
import ChangePasswordForm from "./ChangePasswordForm";
import { getCurrentUser } from "../../../services/UserServices";

function Profile() {
  const user = getCurrentUser();
  const [showChangePassword, setShowChangePassword] = useState(false);

  if (!user) {
    return (
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">Tài khoản của bạn</h2>
        <p className="mb-4 text-gray-600">Vui lòng đăng nhập hoặc đăng ký để tiếp tục</p>
        <div className="flex justify-center space-x-6">
          <Link to="/dang-nhap">
            <button className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition">
              Đăng nhập
            </button>
          </Link>
          <Link to="/dang-ky">
            <button className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 transition">
              Đăng ký
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Tài khoản của bạn</h2>
      <p className="mb-2 text-gray-600">Username: {user.username}</p>
      <p className="mb-4 text-gray-600">Email: {user.email}</p>

      <button
        className="bg-yellow-500 text-white px-6 py-2 rounded-xl hover:bg-yellow-600 transition"
        onClick={() => setShowChangePassword(!showChangePassword)}
      >
        {showChangePassword ? "Đóng" : "Đổi mật khẩu"}
      </button>

      {showChangePassword && <ChangePasswordForm />}
    </div>
  );
}

export default Profile;
