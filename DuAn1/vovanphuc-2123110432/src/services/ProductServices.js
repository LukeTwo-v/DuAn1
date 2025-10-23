import API, { BASE_URL } from "./api";

// 🟢 Chuẩn hoá URL ảnh (tránh lỗi /api dư thừa)
export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;

  const root = BASE_URL.replace(/\/api$/, "");
  return `${root}/${path.replace(/^\/+/, "")}`;
};

// 🟢 Lấy tất cả sản phẩm (cho ProductList)
export const getAllProducts = async (categoryId = null) => {
  try {
    const url = categoryId ? `/products?categoryId=${categoryId}` : "/products";
    const response = await API.get(url);
    return response.data.map((p) => ({
      ...p,
      image: getImageUrl(p.image),
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};


// 🟢 Lấy sản phẩm theo ID (cho ProductEdit)
export const getProductById = async (id) => {
  try {
    const response = await API.get(`/products/${id}`);
    const data = response.data;

    // trả về nguyên object với id, name, price… đúng như backend
    return {
      ...data,
      image: data.image ? data.image : "", // optional
    };
  } catch (error) {
    console.error(`Error fetching product with id ${id}:`, error);
    throw error;
  }
};


// 🟢 Tạo sản phẩm mới (cho ProductAdd)
export const createProduct = async (productRequest) => {
  try {
    const response = await API.post("/products", productRequest);
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
};

// 🟢 Cập nhật sản phẩm (cho ProductEdit)
export const updateProduct = async (id, productRequest) => {
  try {
    const response = await API.put(`/products/${id}`, productRequest);
    return response.data;
  } catch (error) {
    console.error(`Error updating product with id ${id}:`, error);
    throw error;
  }
};

// 🟢 Xóa sản phẩm (cho ProductList)
export const deleteProduct = async (id) => {
  try {
    await API.delete(`/products/${id}`);
  } catch (error) {
    console.error(`Error deleting product with id ${id}:`, error);
    throw error;
  }
};

// 🟣 Upload ảnh sản phẩm (cho ProductAdd & ProductEdit)
export const uploadProductImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await API.post("/products/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return getImageUrl(response.data.url || response.data);
  } catch (error) {
    console.error("Error uploading product image:", error);
    throw error;
  }
};
export const getProductsByBrand = async (brandId) => {
  try {
    const response = await API.get(`/products/byBrand?brandId=${brandId}`);
    return response.data.map(p => ({ ...p, image: getImageUrl(p.image) }));
  } catch (error) {
    console.error(error);
    throw error;
  }
};
