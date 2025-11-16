import React from "react";
import { useLocation } from "react-router-dom";

export default function Payment() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-semibold mb-4">Thanh toán VNPay</h2>
      <p>Đơn hàng #{order?.id} - Tổng tiền: {order?.total?.toLocaleString()} ₫</p>
      <button
        onClick={() => alert("Giả lập thanh toán VNPay thành công!")}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-4"
      >
        Thanh toán VNPay
      </button>
    </div>
  );
}
