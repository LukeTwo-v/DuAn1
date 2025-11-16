// // src/services/orderService.js
// import API from "./api"; // import instance axios đã tạo sẵn

// // ----------------- Orders -----------------

// /**
//  * Lấy tất cả orders
//  * @returns {Promise<Array>}
//  */
// export const getAllOrders = async () => {
//   try {
//     const response = await API.get("/orders");
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching orders:", error);
//     throw error;
//   }
// };

// /**
//  * Lấy order theo ID
//  * @param {number} id
//  * @returns {Promise<Object>}
//  */
// export const getOrderById = async (id) => {
//   try {
//     const response = await API.get(`/orders/${id}`);
//     return response.data;
//   } catch (error) {
//     console.error(`Error fetching order with id ${id}:`, error);
//     throw error;
//   }
// };

// /**
//  * Tạo order mới
//  * @param {Object} orderRequest
//  *  {
//  *    userId: number,
//  *    total: number,
//  *    status: string,
//  *    details: [{ productId, quantity, price }]
//  *  }
//  * @returns {Promise<Object>}
//  */
// export const createOrder = async (orderRequest) => {
//   try {
//     const response = await API.post("/orders", orderRequest);
//     return response.data;
//   } catch (error) {
//     console.error("Error creating order:", error);
//     throw error;
//   }
// };
import API from "./api";

// ----------------- Orders -----------------

export const getAllOrders = async () => {
  try {
    const response = await API.get("/orders");
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

export const getOrderById = async (id) => {
  try {
    const response = await API.get(`/orders/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching order with id ${id}:`, error);
    throw error;
  }
};

export const createOrder = async (orderRequest) => {
  try {
    const response = await API.post("/orders", orderRequest);
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};
