import API, { BASE_URL } from "./api";

// 🟢 Hàm tạo URL ảnh đầy đủ
export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL.replace("/api", "")}/${path.replace(/^\/+/, "")}`;
};

// 🟢 Lấy tất cả brand
export const getAllBrands = async () => {
  try {
    const res = await API.get("/brands");
    return res.data.map((b) => ({
      ...b,
      logo: getImageUrl(b.logo),
    }));
  } catch (error) {
    console.error("Error fetching brands:", error);
    throw error;
  }
};

// 🟢 Lấy brand theo id
export const getBrandById = async (id) => {
  try {
    const res = await API.get(`/brands/${id}`);
    return { ...res.data, logo: getImageUrl(res.data.logo) };
  } catch (error) {
    console.error(`Error fetching brand with id ${id}:`, error);
    throw error;
  }
};

// 🟢 Tạo brand mới
export const createBrand = async (brandRequest) => {
  try {
    const res = await API.post("/brands", brandRequest);
    return res.data;
  } catch (error) {
    console.error("Error creating brand:", error);
    throw error;
  }
};

// 🟡 Cập nhật brand
export const updateBrand = async (id, brandRequest) => {
  try {
    const res = await API.put(`/brands/${id}`, brandRequest);
    return res.data;
  } catch (error) {
    console.error(`Error updating brand with id ${id}:`, error);
    throw error;
  }
};

// 🔴 Xóa brand
export const deleteBrand = async (id) => {
  try {
    await API.delete(`/brands/${id}`);
  } catch (error) {
    console.error(`Error deleting brand with id ${id}:`, error);
    throw error;
  }
};

// 🟣 Upload logo
export const uploadBrandLogo = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await API.post("/brands/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // ✅ Convert sang URL đầy đủ
    return getImageUrl(res.data.url || res.data);
  } catch (error) {
    console.error("Error uploading logo:", error);
    throw error;
  }
};
