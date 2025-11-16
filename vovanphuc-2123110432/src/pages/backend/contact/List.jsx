import React, { useEffect, useState } from "react";
import { getAllContexts, deleteContext } from "../../../services/Context";

const ContextList = () => {
  const [contexts, setContexts] = useState([]);
  const [selectedContext, setSelectedContext] = useState(null); // lưu context được chọn
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      const data = await getAllContexts();
      setContexts(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa không?")) {
      try {
        await deleteContext(id);
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleView = (ctx) => {
    setSelectedContext(ctx);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedContext(null);
    setIsModalOpen(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-700 text-center">Danh sách Yêu cầu / Phàn nàn</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 shadow-sm rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Tiêu đề</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Trạng thái</th>
              <th className="py-3 px-4 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contexts.map((ctx) => (
              <tr key={ctx.id} className="hover:bg-gray-50">
                <td className="py-2 px-4">{ctx.id}</td>
                <td className="py-2 px-4">{ctx.title}</td>
                <td className="py-2 px-4">{ctx.email}</td>
                <td className="py-2 px-4">
                  <span className={`px-2 py-1 rounded text-white ${
                    ctx.status === "PENDING" ? "bg-yellow-500" :
                    ctx.status === "RESOLVED" ? "bg-green-500" :
                    "bg-red-500"
                  }`}>
                    {ctx.status}
                  </span>
                </td>
                <td className="py-2 px-4 space-x-2">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                    onClick={() => handleView(ctx)}
                  >
                    Xem chi tiết
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    onClick={() => handleDelete(ctx.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal chi tiết */}
      {isModalOpen && selectedContext && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
              onClick={closeModal}
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4">{selectedContext.title}</h2>
            <p className="mb-2">
              <span className="font-semibold text-gray-600">Email:</span> {selectedContext.email}
            </p>
            <p className="mb-2">
              <span className="font-semibold text-gray-600">Trạng thái:</span>{" "}
              <span className={`px-2 py-1 rounded text-white ${
                selectedContext.status === "PENDING" ? "bg-yellow-500" :
                selectedContext.status === "RESOLVED" ? "bg-green-500" :
                "bg-red-500"
              }`}>
                {selectedContext.status}
              </span>
            </p>
            <div className="mb-2">
              <span className="font-semibold text-gray-600">Nội dung:</span>
              <p className="mt-1 p-3 bg-gray-100 rounded">{selectedContext.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContextList;
