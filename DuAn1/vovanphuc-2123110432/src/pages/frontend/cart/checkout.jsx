import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
// import CartContext from "../CartContext";

const formatCurrency = (v) => Number(v ?? 0).toLocaleString("vi-VN") + " ₫";

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [success, setSuccess] = useState(false);

  if (!cart.length) return <Navigate to="/gio-hang" />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: gọi API order/create ở đây
    console.log("Order =>", { ...form, cart });
    clearCart();
    setSuccess(true);
  };

  if (success)
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl mb-4 text-green-600">Đặt hàng thành công!</h2>
        <p>Cảm ơn bạn đã mua sắm tại Fresh Drink Store.</p>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-semibold mb-6">Thanh toán</h1>

      {/* form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Họ và tên"
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          placeholder="Số điện thoại"
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          required
          placeholder="Địa chỉ nhận hàng"
          className="w-full border px-4 py-2 rounded"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Đặt hàng
        </button>
      </form>

      {/* order summary */}
      <h2 className="text-xl font-semibold mb-2">Đơn hàng</h2>
      <ul className="space-y-2">
        {cart.map((it) => (
          <li key={it.id} className="flex justify-between">
            <span>
              {it.name} × {it.qty}
            </span>
            <span>
              {formatCurrency((it.price_sale || it.price_buy) * it.qty)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-right text-xl font-bold text-red-600 mt-4">
        Tổng: {formatCurrency(totalPrice)}
      </p>
    </div>
  );
}
