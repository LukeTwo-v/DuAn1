import API, { BASE_URL } from "./api";

// 🟢 Lấy URL ảnh đầy đủ
export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path; // nếu ảnh đã là URL đầy đủ
  return `${BASE_URL.replace("/api", "")}/${path.replace(/^\/+/, "")}`;
};

// 🟢 Lấy tất cả banner
export const getAllBanners = async () => {
  const res = await API.get("/banners");
  return res.data.map((b) => ({
    ...b,
    image: getImageUrl(b.image),
  }));
};

// 🟢 Lấy banner theo ID
export const getBannerById = async (id) => {
  const res = await API.get(`/banners/${id}`);
  return { ...res.data, image: getImageUrl(res.data.image) };
};

// 🟢 Tạo banner mới
export const createBanner = async (data) => {
  const res = await API.post("/banners", data);
  return res.data;
};

// 🟡 Cập nhật banner
export const updateBanner = async (id, data) => {
  const res = await API.put(`/banners/${id}`, data);
  return res.data;
};

// 🔴 Xóa banner
export const deleteBanner = async (id) => {
  const res = await API.delete(`/banners/${id}`);
  return res.data;
};

// 🟣 Upload ảnh (trả về URL)
export const uploadBannerImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await API.post("/banners/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  // ✅ Convert sang URL đầy đủ ngay khi upload
  return getImageUrl(res.data);
};
