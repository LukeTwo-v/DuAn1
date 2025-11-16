import React, { useEffect, useState } from "react";
import { getAllCartItems, deleteCartItem } from "../../../services/cartItemService";
import { getProductById, getImageUrl } from "../../../services/ProductServices";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]); // ✅ danh sách item được chọn
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getAllCartItems();

        const itemsWithProduct = await Promise.all(
          data.map(async (item) => {
            try {
              const product = item.product
                ? item.product
                : await getProductById(item.productId);

              const price = Number(product.price) || 0;
              const discount = Number(product.discount) || 0;
              const finalPrice =
                discount > 0 ? price * (1 - discount / 100) : price;

              return {
                ...item,
                productId: product.id,
                productName: product.name,
                productImage: getImageUrl(product.image),
                productPrice: finalPrice,
                originalPrice: price,
                productDiscount: discount,
              };
            } catch (error) {
              console.error("❌ Lỗi khi lấy thông tin sản phẩm:", error);
              return {
                ...item,
                productName: "Sản phẩm không tồn tại",
                productImage: "",
                productPrice: 0,
                productDiscount: 0,
              };
            }
          })
        );

        setCartItems(itemsWithProduct);
      } catch (err) {
        console.error("❌ Lỗi khi tải giỏ hàng:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?")) return;
    try {
      await deleteCartItem(id);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      setSelectedItems((prev) => prev.filter((i) => i !== id)); // xoá khỏi danh sách chọn
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi khi xóa sản phẩm.");
    }
  };

  const toggleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  const selectedProducts = cartItems.filter((item) =>
    selectedItems.includes(item.id)
  );

  const totalPrice = selectedProducts.reduce(
    (sum, item) => sum + item.productPrice * (item.quantity || 1),
    0
  );

  const handleCheckout = async () => {
    if (selectedProducts.length === 0) {
      alert("Vui lòng chọn ít nhất 1 sản phẩm để thanh toán!");
      return;
    }

    navigate("/thanh-toan", { state: { cartItems: selectedProducts } });
  };

  if (loading)
    return <div className="text-center py-20 text-gray-600">Đang tải giỏ hàng...</div>;

  if (cartItems.length === 0)
    return (
      <div className="text-center py-20 text-gray-700">
        <FaShoppingCart className="text-5xl mx-auto mb-3 text-gray-400" />
        <p>Giỏ hàng của bạn đang trống.</p>
        <Link
          to="/"
          className="mt-4 inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          🛍️ Tiếp tục mua sắm
        </Link>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
        <FaShoppingCart /> Giỏ hàng của bạn
      </h1>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-center">
                <input
                  type="checkbox"
                  checked={selectedItems.length === cartItems.length}
                  onChange={toggleSelectAll}
                />
              </th>
              <th className="p-3">Sản phẩm</th>
              <th className="p-3">Giá</th>
              <th className="p-3 text-center">Số lượng</th>
              <th className="p-3 text-right">Thành tiền</th>
              <th className="p-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50 transition">
                <td className="p-3 text-center">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelectItem(item.id)}
                  />
                </td>

                <td className="p-3 flex items-center gap-3">
                  <img
                    src={item.productImage || "https://via.placeholder.com/80?text=No+Image"}
                    alt={item.productName}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <span className="font-medium">{item.productName}</span>
                </td>

                <td className="p-3 text-blue-600 font-semibold">
                  {item.productPrice?.toLocaleString()} ₫
                  {item.productDiscount > 0 && (
                    <span className="block text-gray-400 line-through text-sm">
                      {item.originalPrice?.toLocaleString()} ₫
                    </span>
                  )}
                </td>

                <td className="p-3 text-center">{item.quantity}</td>

                <td className="p-3 text-right font-semibold text-gray-800">
                  {(item.productPrice * (item.quantity || 1)).toLocaleString()} ₫
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:text-red-800 transition"
                    title="Xóa sản phẩm"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center p-5 bg-gray-50">
          <p className="text-xl font-semibold text-gray-800">
            Đã chọn: {selectedItems.length} sản phẩm —{" "}
            Tổng:{" "}
            <span className="text-blue-600">{totalPrice.toLocaleString()} ₫</span>
          </p>
          <button
            onClick={handleCheckout}
            disabled={selectedItems.length === 0}
            className={`px-6 py-3 rounded-lg text-white transition ${
              selectedItems.length > 0
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
}
