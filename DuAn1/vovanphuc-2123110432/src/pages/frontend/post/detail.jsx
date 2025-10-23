import React from "react";
import { useParams, Link } from "react-router-dom";

const dummyPosts = [
  {
    slug: "uu-diem-nuoc-uong-fresh-drinks",
    title: "Ưu điểm của nước uống Fresh Drinks",
    content:
      "Fresh Drinks cam kết mang đến những sản phẩm nước uống tự nhiên, không chất bảo quản, đảm bảo tươi ngon và tốt cho sức khỏe. Sản phẩm đa dạng từ nước ép trái cây, trà thảo mộc đến nước khoáng tinh khiết, đáp ứng mọi nhu cầu của khách hàng.",
    image: "/fresh-drinks-post.jpg",
  },
  {
    slug: "huong-dan-lua-chon-nuoc-uong-an-toan",
    title: "Hướng dẫn chọn nước uống an toàn cho gia đình",
    content:
      "Lựa chọn nước uống sạch và an toàn là yếu tố quan trọng để bảo vệ sức khỏe gia đình bạn. Chúng tôi cung cấp các sản phẩm được kiểm định nghiêm ngặt với nguồn gốc rõ ràng, giúp bạn yên tâm hơn khi sử dụng.",
    image: "/safe-drinks.jpg",
  },
];

function PostDetail() {
  const { slug } = useParams();
  const post = dummyPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div
        style={{
          maxWidth: 800,
          margin: "40px auto",
          padding: 20,
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          color: "#e74c3c",
          textAlign: "center",
          fontSize: 18,
        }}
      >
        Không tìm thấy bài viết.
      </div>
    );
  }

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
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <img
          src={post.image}
          alt={post.title}
          style={{
            width: "100%",
            maxWidth: 600,
            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            height: "auto",
          }}
        />
      </div>
      <h1
        style={{
          fontSize: 28,
          fontWeight: "700",
          color: "#27ae60",
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        {post.title}
      </h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, color: "#555", marginBottom: 24 }}>
        {post.content}
      </p>

      <Link
        to="/bai-viet"
        style={{
          display: "inline-block",
          color: "#27ae60",
          textDecoration: "none",
          fontWeight: "600",
          fontSize: 16,
          cursor: "pointer",
          transition: "color 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#1e8449")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#27ae60")}
        title="Quay lại danh sách bài viết"
      >
        ← Quay lại danh sách bài viết
      </Link>
    </div>
  );
}

export default PostDetail;
