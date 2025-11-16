import API from "./api";

// Lấy tất cả cart items
export const getAllCartItems = async () => {
  const response = await API.get("/cart-items");
  return response.data;
};  

// Thêm mới cart item
export const addCartItem = async (cartItemRequest) => {
  const response = await API.post("/cart-items", cartItemRequest);
  return response.data;
};

// Xóa cart item
export const deleteCartItem = async (id) => {
  await API.delete(`/cart-items/${id}`);
};
