import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { createOrder } from "../../../services/OrderServices";
import { createPayment } from "../../../services/paymentService";
import { getCurrentUser, updateUser } from "../../../services/UserServices";
import { deleteCartItem } from "../../../services/cartItemService";

// 🏬 Tọa độ shop cố định
const SHOP_LOCATION = { lat: 10.83078748858907, lng: 106.77506006379178 };

// 🔹 Hàm tính khoảng cách giữa 2 tọa độ (km)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // bán kính Trái Đất (km)
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // km
}

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cartItems = state?.cartItems || [];
  const user = getCurrentUser();

  const [customerName, setCustomerName] = useState(user?.fullName || "");
  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [shippingFee, setShippingFee] = useState(0);
  const [distance, setDistance] = useState(0);
  const [userCoordinates, setUserCoordinates] = useState({ lat: null, lng: null });

  const totalProductPrice = cartItems.reduce(
    (sum, item) => sum + item.productPrice * item.quantity,
    0
  );

  // 🔹 Lấy tọa độ từ địa chỉ người dùng qua Google API
  const fetchCoordinates = async (addressText) => {
    try {
      const res = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          addressText
        )}&key=YOUR_GOOGLE_MAPS_API_KEY`
      );
      if (res.data.status === "OK") {
        const location = res.data.results[0].geometry.location;
        return { lat: location.lat, lng: location.lng };
      }
    } catch (error) {
      console.error("Lỗi khi lấy tọa độ:", error);
    }
    return null;
  };

  // 🔹 Tính phí vận chuyển & cập nhật tọa độ khi địa chỉ thay đổi
  useEffect(() => {
    const updateShipping = async () => {
      if (!address.trim()) return;
      const coords = await fetchCoordinates(address);
      if (!coords) return;

      setUserCoordinates(coords); // lưu tọa độ

      const dist = calculateDistance(
        SHOP_LOCATION.lat,
        SHOP_LOCATION.lng,
        coords.lat,
        coords.lng
      );
      setDistance(dist.toFixed(2));
      const fee = dist <= 5 ? 0 : Math.round((dist - 5) * 10000);
      setShippingFee(fee);
    };
    updateShipping();
  }, [address]);

  const handleConfirmOrder = async () => {
    if (!customerName.trim() || !address.trim() || !phone.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin người nhận!");
      return;
    }

    try {
      // Cập nhật thông tin user
      await updateUser(user.id, { fullName: customerName, address, phone });
      const updatedUser = { ...user, fullName: customerName, address, phone };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      // Tạo đơn hàng
      const orderReq = {
        total: totalProductPrice + shippingFee,
        status: "PENDING",
        shippingAddress: address,
        customerName,
        details: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.productPrice,
        })),
      };

      const order = await createOrder(orderReq);

      if (paymentMethod === "CASH") {
        await createPayment({
          orderId: order.id,
          paymentMethod: "CASH",
          paymentStatus: "UNPAID",
        });

        // Xóa giỏ hàng
        for (const item of cartItems) {
          await deleteCartItem(item.id).catch((err) =>
            console.error("Lỗi khi xoá sản phẩm khỏi giỏ:", err)
          );
        }

        alert("✅ Đặt hàng thành công!");
        navigate("/");
      } else if (paymentMethod === "VNPAY") {
        navigate("/payment", { state: { order } });
      }
    } catch (error) {
      console.error("❌ Lỗi khi đặt hàng:", error);
      alert("Đặt hàng thất bại, vui lòng thử lại!");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 text-gray-700">
        <p>Không có sản phẩm nào để thanh toán.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          🛒 Quay lại mua hàng
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        🧾 Xác nhận đơn hàng
      </h2>

      {/* --- Danh sách sản phẩm --- */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Sản phẩm của bạn</h3>
        <div className="bg-gray-50 rounded-lg overflow-hidden border">
          <table className="min-w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3">Sản phẩm</th>
                <th className="p-3 text-center">Số lượng</th>
                <th className="p-3 text-right">Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.productId} className="border-t">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={
                        item.productImage ||
                        "https://via.placeholder.com/60?text=No+Image"
                      }
                      alt={item.productName}
                      className="w-14 h-14 object-cover rounded"
                    />
                    <span>{item.productName}</span>
                  </td>
                  <td className="p-3 text-center">{item.quantity}</td>
                  <td className="p-3 text-right text-blue-600 font-semibold">
                    {(item.productPrice * item.quantity).toLocaleString()} ₫
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- Phí vận chuyển --- */}
        <div className="flex justify-between items-center mt-4 text-gray-700 border-t pt-3">
          <span>Phí vận chuyển:</span>
          <span className="font-semibold">
            {shippingFee === 0
              ? "Miễn phí 🚚"
              : `${shippingFee.toLocaleString()} ₫`}
          </span>
        </div>
        {distance > 0 && (
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>Khoảng cách:</span>
            <span>{distance} km</span>
          </div>
        )}
      </div>

      {/* --- Thông tin người nhận --- */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Thông tin người nhận</h3>
        <div className="bg-gray-50 border rounded-lg p-4 mt-2">
          <p><strong>Họ tên:</strong> {customerName}</p>
          <p><strong>Địa chỉ:</strong> {address || "Chưa có địa chỉ"}</p>
          <p><strong>Số điện thoại:</strong> {phone || "Chưa có số điện thoại"}</p>
          {userCoordinates.lat && userCoordinates.lng && (
            <p>
              <strong>Kinh độ / Vĩ độ:</strong> {userCoordinates.lat.toFixed(6)} / {userCoordinates.lng.toFixed(6)}
            </p>
          )}
        </div>

        {/* --- Chỉnh sửa thông tin --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-gray-700 mb-1">Họ tên người nhận</label>
            <input
              type="text"
              className="border rounded w-full px-3 py-2"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Số điện thoại</label>
            <input
              type="text"
              className="border rounded w-full px-3 py-2"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">Địa chỉ</label>
            <textarea
              className="border rounded w-full px-3 py-2"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* --- Phương thức thanh toán --- */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Phương thức thanh toán</h3>
        <select
          className="border px-4 py-2 rounded w-full"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="CASH">💵 Tiền mặt khi nhận hàng</option>
          <option value="VNPAY">💳 VNPay</option>
        </select>
      </div>

      {/* --- Tổng tiền --- */}
      <div className="text-xl font-semibold mb-6 border-t pt-3">
        <div className="flex justify-between text-gray-700">
          <span>Tổng sản phẩm:</span>
          <span>{totalProductPrice.toLocaleString()} ₫</span>
        </div>
        <div className="flex justify-between text-gray-700 mt-1">
          <span>Phí vận chuyển:</span>
          <span>
            {shippingFee === 0
              ? "Miễn phí 🚚"
              : `${shippingFee.toLocaleString()} ₫`}
          </span>
        </div>
        <div className="flex justify-between text-blue-700 mt-2 text-2xl">
          <span>Tổng cộng:</span>
          <span className="font-bold">
            {(totalProductPrice + shippingFee).toLocaleString()} ₫
          </span>
        </div>
      </div>

      {/* --- Xác nhận --- */}
      <button
        onClick={handleConfirmOrder}
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition w-full"
      >
        ✅ Xác nhận đặt hàng
      </button>
    </div>
  );
}
