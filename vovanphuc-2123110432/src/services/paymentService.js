import API from "./api";

// 🟢 Lấy tất cả payment
export const getAllPayments = async () => {
  try {
    const response = await API.get("/payments");
    return response.data;
  } catch (error) {
    console.error("Error fetching payments:", error);
    throw error;
  }
};

// 🟢 Lấy payment theo ID
export const getPaymentById = async (id) => {
  try {
    const response = await API.get(`/payments/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching payment with id ${id}:`, error);
    throw error;
  }
};

// 🟢 Tạo payment mới
export const createPayment = async (paymentRequest) => {
  try {
    const response = await API.post("/payments", paymentRequest);
    return response.data;
  } catch (error) {
    console.error("Error creating payment:", error);
    throw error;
  }
};

// 🟡 Cập nhật payment
export const updatePayment = async (id, paymentRequest) => {
  try {
    const response = await API.put(`/payments/${id}`, paymentRequest);
    return response.data;
  } catch (error) {
    console.error(`Error updating payment with id ${id}:`, error);
    throw error;
  }
};

// 🔴 Xóa payment
export const deletePayment = async (id) => {
  try {
    await API.delete(`/payments/${id}`);
  } catch (error) {
    console.error(`Error deleting payment with id ${id}:`, error);
    throw error;
  }
};
