import API, { BASE_URL } from "./api";

// 🟢 Lấy URL ảnh đầy đủ
export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path; // nếu đã là URL đầy đủ
  return `${BASE_URL.replace("/api", "")}/${path.replace(/^\/+/, "")}`;
};

// 🟢 Lấy tất cả post
export const getAllPosts = async () => {
  const res = await API.get("/posts");
  return res.data.map((p) => ({
    ...p,
    image: getImageUrl(p.image),
  }));
};

// 🟢 Lấy post theo ID
export const getPostById = async (id) => {
  const res = await API.get(`/posts/${id}`);
  return { ...res.data, image: getImageUrl(res.data.image) };
};

// 🟢 Tạo post mới (Admin)
export const createPost = async (data) => {
  const res = await API.post("/posts", data);
  return res.data;
};

// 🟡 Cập nhật post (Admin)
export const updatePost = async (id, data) => {
  const res = await API.put(`/posts/${id}`, data);
  return res.data;
};

// 🔴 Xóa post (Admin)
export const deletePost = async (id) => {
  const res = await API.delete(`/posts/${id}`);
  return res.data;
};

// 🟣 Upload ảnh (trả về URL)
export const uploadPostImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await API.post("/posts/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  // ✅ Convert sang URL đầy đủ ngay khi upload
  return getImageUrl(res.data);
};
