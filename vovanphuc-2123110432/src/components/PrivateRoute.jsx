import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/UserServices"; // ✅ import từ file bạn có sẵn

export default function PrivateRoute({ children }) {
  const user = getCurrentUser();

  // ❌ Nếu chưa đăng nhập hoặc không phải admin thì chuyển hướng về trang login
  if (!user || user.role !== "ADMIN") {
    return <Navigate to="/admin/login" replace />;
  }

  // ✅ Nếu hợp lệ -> cho phép truy cập
  return children;
}
