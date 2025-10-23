import React, { useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      name: "Nước khoáng Lavie 500ml",
      price: 8000,
      quantity: 2,
      image: "/lavie.jpg",
    },
    {
      name: "Trà Ô Long C2 360ml",
      price: 10000,
      quantity: 1,
      image: "/c2.jpg",
    },
    {
      name: "Nước cam Twister 1L",
      price: 18000,
      quantity: 1,
      image: "/twister.jpg",
    },
  ]);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const removeItem = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  const clearCart = () => {
    if (window.confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
      setCartItems([]);
    }
  };

  const updateQuantity = (index, qty) => {
    if (qty < 1) return;
    const newCart = [...cartItems];
    newCart[index].quantity = qty;
    setCartItems(newCart);
  };

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: 18, color: "#555" }}>
          Giỏ hàng đang trống.
        </p>
      ) : (
        <>
          <div style={{ textAlign: "right", marginBottom: 10 }}>
            <button
              onClick={clearCart}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: 5,
                cursor: "pointer",
                fontWeight: "bold",
              }}
              title="Xóa tất cả sản phẩm trong giỏ hàng"
            >
              Xóa giỏ hàng
            </button>
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <thead style={{ backgroundColor: "#0097a7", color: "white" }}>
              <tr>
                <th style={{ padding: "12px 15px", textAlign: "left" }}>
                  Sản phẩm
                </th>
                <th style={{ padding: "12px 15px", textAlign: "right" }}>
                  Giá
                </th>
                <th style={{ padding: "12px 15px", textAlign: "center" }}>
                  Số lượng
                </th>
                <th style={{ padding: "12px 15px", textAlign: "right" }}>
                  Thành tiền
                </th>
                <th style={{ padding: "12px 15px", textAlign: "center" }}>
                  Hành động
                </th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: "1px solid #ddd",
                    backgroundColor: i % 2 === 0 ? "#f9f9f9" : "white",
                  }}
                >
                  <td style={{ padding: "12px 15px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 6,
                          objectFit: "cover",
                          border: "1px solid #ccc",
                        }}
                      />
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 15px", textAlign: "right" }}>
                    {item.price.toLocaleString("vi-VN")}₫
                  </td>
                  <td style={{ padding: "12px 15px", textAlign: "center" }}>
                    <input
                      type="number"
                      value={item.quantity}
                      min={1}
                      onChange={(e) =>
                        updateQuantity(i, parseInt(e.target.value) || 1)
                      }
                      style={{
                        width: 60,
                        padding: 5,
                        borderRadius: 4,
                        border: "1px solid #ccc",
                        textAlign: "center",
                      }}
                    />
                  </td>
                  <td style={{ padding: "12px 15px", textAlign: "right" }}>
                    {(item.price * item.quantity).toLocaleString("vi-VN")}₫
                  </td>
                  <td style={{ padding: "12px 15px", textAlign: "center" }}>
                    <button
                      onClick={() => removeItem(i)}
                      style={{
                        backgroundColor: "#e74c3c",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: 4,
                        cursor: "pointer",
                      }}
                      title="Xóa sản phẩm"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}

              <tr style={{ backgroundColor: "#e0f7fa", fontWeight: "bold" }}>
                <td colSpan="3" style={{ textAlign: "right", padding: "12px 15px" }}>
                  Tổng cộng:
                </td>
                <td style={{ padding: "12px 15px", textAlign: "right" }}>
                  {totalPrice.toLocaleString("vi-VN")}₫
                </td>
                <td></td>
              </tr>

              <tr>
                <td colSpan="5" style={{ textAlign: "right", padding: "12px 15px" }}>
                  <button
                    onClick={() => alert("Đi tới trang thanh toán")}
                    style={{
                      backgroundColor: "#2ecc71",
                      color: "white",
                      padding: "10px 20px",
                      borderRadius: 5,
                      border: "none",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Thanh toán
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default Cart;
