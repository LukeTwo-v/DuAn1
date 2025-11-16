import { useEffect, useState } from "react";
import { getAllPosts } from "../../../services/Post";
import { Link } from "react-router-dom";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllPosts()
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Lỗi khi lấy bài viết");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Đang tải bài viết...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">📚 Danh sách bài viết</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/bai-viet/${post.id}`}
            className="block border rounded-lg shadow hover:shadow-lg transition p-3"
          >
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover rounded-md"
              />
            )}
            <h2 className="text-xl font-semibold mt-3">{post.title}</h2>
            <p className="text-gray-600 mt-1 line-clamp-2">{post.content}</p>
            <p className="text-blue-600 mt-3 hover:underline">Xem chi tiết →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
