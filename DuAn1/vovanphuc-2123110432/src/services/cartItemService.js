// src/services/cartItemService.js
import API from "./api";

// Lấy tất cả cart items
export const getAllCartItems = async () => {
  try {
    const response = await API.get("/cart-items");
    return response.data;
  } catch (error) {
    console.error("Error fetching cart items:", error);
    throw error;
  }
};

// Thêm mới cart item
export const addCartItem = async (cartItemRequest) => {
  try {
    const response = await API.post("/cart-items", cartItemRequest);
    return response.data;
  } catch (error) {
    console.error("Error adding cart item:", error);
    throw error;
  }
};

// Xóa cart item theo id
export const deleteCartItem = async (id) => {
  try {
    await API.delete(`/cart-items/${id}`);
  } catch (error) {
    console.error(`Error deleting cart item with id ${id}:`, error);
    throw error;
  }
};
