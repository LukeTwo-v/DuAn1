import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../../../services/UserServices";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const data = await getAllUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("🗑️ Bạn có chắc muốn xóa người dùng này?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-semibold">👥 Danh sách người dùng</h2>
        <Link
          to="/admin/user/add"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          ➕ Thêm người dùng
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Avatar</th>
              <th className="p-3 text-left">Tên đăng nhập</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Vai trò</th>
              <th className="p-3 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{u.id}</td>
                <td className="p-3">
                  <img
                    src={u.avatar}
                    alt=""
                    className="w-12 h-12 rounded-full border object-cover"
                  />
                </td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 font-medium">{u.role}</td>
                <td className="p-3 text-center space-x-2">
                  <Link
                    to={`/admin/user/edit/${u.id}`}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    ✏️ Sửa
                  </Link>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    🗑️ Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
