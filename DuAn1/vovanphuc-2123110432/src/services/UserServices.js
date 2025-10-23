import API from "./api";

// 🧠 Lấy tất cả user
export const getAllUsers = async () => {
  const res = await API.get("/users");
  return res.data;
};

// 🧠 Lấy user theo ID
export const getUserById = async (id) => {
  const res = await API.get(`/users/${id}`);
  return res.data;
};

// 🧠 Thêm user mới
export const createUser = async (data) => {
  const res = await API.post("/users", data);
  return res.data;
};

// 🧠 Cập nhật user
export const updateUser = async (id, data) => {
  const res = await API.put(`/users/${id}`, data);
  return res.data;
};

// 🧠 Xóa user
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
  return res.data.trim(); // đảm bảo không có khoảng trắng
};
