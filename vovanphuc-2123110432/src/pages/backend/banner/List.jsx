import React, { useEffect, useState } from "react";
import { getAllBanners, deleteBanner } from "../../../services/BannerServices";
import { Link } from "react-router-dom";

const BannerList = () => {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    loadBanners();
  }, []);

  const loadBanners = async () => {
    const data = await getAllBanners();
    setBanners(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa banner này không?")) {
      await deleteBanner(id);
      loadBanners();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-blue-600">📜 Danh sách Banner</h3>
        <Link
          to="/admin/banner/add"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Thêm Banner
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded">
          <thead className="bg-gray-100 text-center">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Tiêu đề</th>
              <th className="py-2 px-4 border-b">Ảnh</th>
              <th className="py-2 px-4 border-b">Liên kết</th>
              <th className="py-2 px-4 border-b">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {banners.length > 0 ? (
              banners.map((b) => (
                <tr key={b.id} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{b.id}</td>
                  <td className="py-2 px-4 border-b">{b.title}</td>
                  <td className="py-2 px-4 border-b">
                    <img
                      src={b.image}
                      alt={b.title}
                      className="h-24 w-36 object-cover rounded"
                      onError={(e) => (e.target.src = "/no-image.png")}
                    />
                  </td>
                  <td className="py-2 px-4 border-b break-all">
                    <a href={b.link} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
                      {b.link}
                    </a>
                  </td>
                  <td className="py-2 px-4 border-b space-x-2">
                    <Link
                      to={`/admin/banner/edit/${b.id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                    >
                      ✏️ Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(b.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                    >
                      🗑️ Xóa
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-4 text-center text-gray-400">
                  Chưa có banner nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BannerList;
