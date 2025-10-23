import React from "react";

function Introduce() {
  return (
    <div
      style={{
        maxWidth: 800,
        margin: "40px auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#333",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 40 }}>
        <h1
          style={{
            fontSize: 30,
            color: "#27ae60",
            marginBottom: 10,
            fontWeight: "700",
          }}
        >
          Giới thiệu về Fresh Drinks
        </h1>
        <p style={{ fontSize: 18, color: "#555", marginTop: 0 }}>
          Nơi cung cấp nước uống tươi ngon, sạch và an toàn cho sức khỏe của bạn
        </p>
      </header>

      <section
        style={{
          display: "flex",
          gap: 30,
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: 40,
        }}
      >
        <div style={{ flex: "1 1 300px", minWidth: 280 }}>
          <h2
            style={{
              fontSize: 24,
              marginBottom: 16,
              fontWeight: "600",
              color: "#2c3e50",
            }}
          >
            Về chúng tôi
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "#444" }}>
            Fresh Drinks là thương hiệu nước uống uy tín với đa dạng sản phẩm
            từ nước trái cây, trà thảo mộc đến nước khoáng tinh khiết. Chúng
            tôi cam kết sử dụng nguyên liệu tự nhiên, quy trình sản xuất sạch
            để bảo vệ sức khỏe khách hàng.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.6, marginTop: 10, color: "#444" }}>
            Với đội ngũ tận tâm và nhiều năm kinh nghiệm, Fresh Drinks luôn
            đặt sự hài lòng và tin tưởng của khách hàng lên hàng đầu.
          </p>
        </div>

        <div style={{ flex: "1 1 300px", minWidth: 280, textAlign: "center" }}>
          <img
            src="/fresh-drinks.jpg"
            alt="Nước uống tươi ngon"
            style={{
              width: "100%",
              borderRadius: 12,
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
              objectFit: "cover",
              height: 220,
            }}
          />
        </div>
      </section>

      <section style={{ textAlign: "center" }}>
        <h3
          style={{
            fontSize: 22,
            color: "#27ae60",
            marginBottom: 20,
            fontWeight: "600",
          }}
        >
          Thưởng thức thức uống tươi mát ngay hôm nay!
        </h3>
        <button
          style={{
            backgroundColor: "#27ae60",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "12px 30px",
            fontSize: 16,
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 3px 7px rgba(39, 174, 96, 0.5)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#219150")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
          onClick={() => alert("Đi đến trang sản phẩm!")}
          title="Xem sản phẩm"
        >
          Xem sản phẩm
        </button>
      </section>
    </div>
  );
}

export default Introduce;
