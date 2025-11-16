import API, { BASE_URL } from "./api";

// 🟢 Hàm tạo URL đầy đủ cho ảnh
export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path; // nếu là URL đầy đủ
  return `${BASE_URL.replace("/api", "")}/${path.replace(/^\/+/, "")}`;
};

// 🟢 Lấy tất cả category
export const getAllCategories = async () => {
  try {
    const res = await API.get("/categories");
    return res.data.map((cat) => ({
      ...cat,
      image: getImageUrl(cat.image),
    }));
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

// 🟢 Lấy category theo id
export const getCategoryById = async (id) => {
  try {
    const res = await API.get(`/categories/${id}`);
    return { ...res.data, image: getImageUrl(res.data.image) };
  } catch (error) {
    console.error(`Error fetching category with id ${id}:`, error);
    throw error;
  }
};

// 🟢 Tạo mới category
export const createCategory = async (categoryRequest) => {
  try {
    const res = await API.post("/categories", categoryRequest);
    return res.data;
  } catch (error) {
    console.error("Error creating category:", error);
    throw error;
  }
};

// 🟡 Cập nhật category
export const updateCategory = async (id, categoryRequest) => {
  try {
    const res = await API.put(`/categories/${id}`, categoryRequest);
    return res.data;
  } catch (error) {
    console.error(`Error updating category with id ${id}:`, error);
    throw error;
  }
};

// 🔴 Xóa category
export const deleteCategory = async (id) => {
  try {
    await API.delete(`/categories/${id}`);
  } catch (error) {
    console.error(`Error deleting category with id ${id}:`, error);
    throw error;
  }
};

// 🟣 Upload ảnh category
export const uploadCategoryImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await API.post("/categories/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // ✅ Convert sang URL đầy đủ ngay khi upload
    return getImageUrl(res.data);
  } catch (error) {
    console.error("Error uploading category image:", error);
    throw error;
  }
};
