// src/layouts/site/index.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation, Outlet } from "react-router-dom";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

const slides = ["/nuoc1.jpg", "/nuoc2.jpg", "/nuoc3.jpg"];
const navs = [
  { to: "/", label: "Trang chủ", exact: true },
  { to: "/gioi-thieu", label: "Giới thiệu" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/lien-he", label: "Liên hệ" },
  { to: "/bai-viet", label: "Bài viết" },
];

const productSub = [
  { to: "/san-pham/nuoc-sui", label: "Nước suối" },
  { to: "/san-pham/nuoc-ngot", label: "Nước ngọt" },
  { to: "/san-pham/nuoc-tang-luc", label: "Nước tăng lực" },
  { to: "/san-pham/nuoc-trai-cay", label: "Nước trái cây" },
];

const userSub = [
  { to: "/dang-nhap", label: "Đăng nhập" },
  { to: "/dang-ky", label: "Đăng ký" },
];

const cartSub = [
  { to: "/gio-hang", label: "Giỏ hàng" },
  { to: "/thanh-toan", label: "Thanh toán" },
];

export default function SiteLayout() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [showProductSub, setShowProductSub] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/san-pham?search=${encodeURIComponent(search)}`);
    }
  };

  const isActive = (to, exact) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to) && to !== "/";
  };

  let subBar = null;
  if (location.pathname.startsWith("/dang-nhap") || location.pathname.startsWith("/dang-ky")) subBar = userSub;
  else if (location.pathname.startsWith("/gio-hang") || location.pathname.startsWith("/thanh-toan")) subBar = cartSub;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 999, background: "linear-gradient(90deg, #81d4fa 0%, #aed581 100%)", color: "white", padding: "12px 0", boxShadow: "0 2px 8px #c8e6c9" }}>
        <div style={{ maxWidth: 950, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "0 12px" }}>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            <span style={{ fontSize: 24, fontWeight: "bold" }}>🍹 Fresh Drink Store 🧃</span>
            <span style={{ fontSize: 14 }}>Cửa hàng nước uống tươi mát mỗi ngày!</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link to="/gio-hang" style={{ color: "#fff", fontSize: 24 }}>
              <FaShoppingCart />
            </Link>
            <Link to="/thong-tin" style={{ color: "#fff", fontSize: 26 }}>
              <FaUserCircle />
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{ background: "#fff", boxShadow: "0 2px 8px #c8e6c9", display: "flex", justifyContent: "center", alignItems: "center", gap: 24, padding: "12px 0", fontWeight: "bold", fontSize: 17, position: "sticky", top: 70, zIndex: 998 }}>
        {navs.map((s, i) =>
          s.label === "Sản phẩm" ? (
            <div key={i} style={{ position: "relative", display: "inline-block" }} onMouseEnter={() => setShowProductSub(true)} onMouseLeave={() => setShowProductSub(false)}>
              <Link to={s.to} style={{ color: isActive(s.to, s.exact) ? "#fff" : "#388e3c", background: isActive(s.to, s.exact) ? "#66bb6a" : "none", textDecoration: "none", padding: "6px 18px", borderRadius: 20 }}>
                {s.label}
              </Link>
              {showProductSub && (
                <div style={{ position: "absolute", top: "110%", left: 0, background: "#fff", boxShadow: "0 2px 8px #c8e6c9", borderRadius: 12, padding: "8px 0", minWidth: 180, zIndex: 100 }}>
                  {productSub.map((item, idx) => (
                    <Link key={idx} to={item.to} style={{ display: "block", color: "#388e3c", padding: "8px 24px", textDecoration: "none" }}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link key={i} to={s.to} style={{ color: isActive(s.to, s.exact) ? "#fff" : "#388e3c", background: isActive(s.to, s.exact) ? "#66bb6a" : "none", textDecoration: "none", padding: "6px 18px", borderRadius: 20 }}>
              {s.label}
            </Link>
          )
        )}
        <form onSubmit={handleSearch} style={{ marginLeft: 24, display: "flex", alignItems: "center" }}>
          <input type="text" placeholder="Tìm nước uống..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "6px 12px", borderRadius: 20, border: "1px solid #81c784", marginRight: 8 }} />
          <button type="submit" style={{ background: "#388e3c", color: "#fff", borderRadius: 20, padding: "6px 18px", cursor: "pointer" }}>Tìm</button>
        </form>
      </nav>

      {/* Nội dung động */}
      <main style={{ flexGrow: 1, maxWidth: 950, margin: "0 auto", padding: "0 12px 32px" }}>
        <Outlet /> {/* ❤️ Đây là chỗ render route con */}
      </main>

      {/* Footer */}
      <footer style={{ background: "#66bb6a", padding: 24, color: "#fff", fontSize: 16, textAlign: "center" }}>
        <div>© 2025 Fresh Drink Store. All rights reserved.</div>
        <div>Email: vovanphucdilinh@gmail.com | Hotline: 0328053745</div>
      </footer>
    </div>
  );
}
