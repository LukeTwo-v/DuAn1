import React, { useEffect, useState } from "react";
import { getAllPosts, deletePost } from "../../../services/Post";
import { Link } from "react-router-dom";

const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await getAllPosts();
    setPosts(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa post này không?")) {
      await deletePost(id);
      loadPosts();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-blue-600">📜 Danh sách Post</h3>
        <Link
          to="/admin/post/add"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Thêm Post
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded">
          <thead className="bg-gray-100 text-center">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Tiêu đề</th>
              <th className="py-2 px-4 border-b">Ảnh</th>
              <th className="py-2 px-4 border-b">Nội dung</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {posts.length > 0 ? (
              posts.map((p) => (
                <tr key={p.id} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{p.id}</td>
                  <td className="py-2 px-4 border-b">{p.title}</td>
                  <td className="py-2 px-4 border-b">
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-24 w-36 object-cover rounded"
                        onError={(e) => (e.target.src = "/no-image.png")}
                      />
                    )}
                  </td>
                  <td className="py-2 px-4 border-b break-all">{p.content}</td>
                  <td className="py-2 px-4 border-b">{p.status}</td>
                  <td className="py-2 px-4 border-b space-x-2">
                    <Link
                      to={`/admin/post/edit/${p.id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                    >
                      ✏️ Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                    >
                      🗑️ Xóa
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-4 text-center text-gray-400">
                  Chưa có post nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PostList;
