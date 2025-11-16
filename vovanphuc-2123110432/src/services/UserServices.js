import API from "./api";

// 🧠 Đăng ký người dùng mới
export const registerUser = async (data) => {
  try {
    const res = await API.post("/auth/register", data);
    return res.data; // Trả về thông tin userResponse từ backend
  } catch (err) {
    console.error("Register failed:", err.response?.data || err.message);
    throw err;
  }
};

// 🧠 Đăng nhập người dùng (sử dụng email + password)
export const loginUser = async ({ email, password }) => {
  try {
    const res = await API.post("/auth/login", { email, password });
    const { token, user } = res.data;

    // Lưu token & user vào localStorage
    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    return res.data;
  } catch (err) {
    console.error("Login failed:", err.response?.data || err.message);
    throw err;
  }
};

// 🧠 Đăng xuất
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// 🧠 Lấy tất cả user (ADMIN)
export const getAllUsers = async () => {
  const res = await API.get("/users");
  return res.data;
};

// 🧠 Lấy user theo ID
export const getUserById = async (id) => {
  const res = await API.get(`/users/${id}`);
  return res.data;
};

// 🧠 Tạo user mới (ADMIN)
export const createUser = async (data) => {
  const res = await API.post("/users", data);
  return res.data;
};

// 🧠 Cập nhật user
export const updateUser = async (id, data) => {
  const res = await API.put(`/users/${id}`, data);
  return res.data;
};

// 🧠 Xóa user (ADMIN)
export const deleteUser = async (id) => {
  await API.delete(`/users/${id}`);
};

// 🧠 Upload ảnh đại diện
export const uploadUserAvatar = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await API.post("/users/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.trim();
};

// 🧠 Lấy user hiện tại từ localStorage
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// 🧠 Lấy token hiện tại từ localStorage
export const getToken = () => localStorage.getItem("token");
// 🧠 Đổi mật khẩu người dùng
export const updatePassword = async (userId, oldPassword, newPassword) => {
  try {
    const res = await API.put(`/users/${userId}/change-password`, {
      oldPassword,
      newPassword,
    });
    return res.data;
  } catch (err) {
    console.error("Change password failed:", err.response?.data || err.message);
    throw err;
  }
};

