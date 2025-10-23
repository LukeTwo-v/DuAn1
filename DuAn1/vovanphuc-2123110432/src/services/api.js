import axios from "axios";

const BASE_URL = "http://localhost:8080"; // ⚙️ Thay nếu backend khác port

const API = axios.create({
  baseURL: `${BASE_URL}/api`, // Tất cả request bắt đầu bằng /api
  headers: { "Content-Type": "application/json" },
});

export { BASE_URL };
export default API;
