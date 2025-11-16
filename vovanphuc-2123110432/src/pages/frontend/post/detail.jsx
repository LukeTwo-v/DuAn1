// src/pages/frontend/post/detail.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById, getImageUrl } from "../../../services/Post";

export default function PostDetail() {
  const { id } = useParams(); // Lấy ID từ URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Giả sử bạn lưu token trong localStorage
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getPostById(id, token)
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <div className="text-center p-4">⏳ Đang tải bài viết...</div>;
  if (error) return <div className="text-center p-4 text-red-600">❌ {error}</div>;
  if (!post) return <div className="text-center p-4">Không tìm thấy bài viết</div>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      {post.image && (
        <img
          src={getImageUrl(post.image)}
          alt={post.title}
          className="w-full h-64 object-cover rounded-md mb-4"
        />
      )}
      <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
    </div>
  );
}
