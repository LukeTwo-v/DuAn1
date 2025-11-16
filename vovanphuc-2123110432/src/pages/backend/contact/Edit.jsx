import React, { useEffect, useState } from "react";
import { getContextById, updateContext } from "../../../services/Context";

const ContextEdit = ({ id, onSuccess }) => {
  const [context, setContext] = useState({ title: "", description: "", email: "" });

  useEffect(() => {
    const fetchContext = async () => {
      try {
        const data = await getContextById(id);
        setContext(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchContext();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateContext(id, context);
      if (onSuccess) onSuccess();
      alert("Cập nhật thành công!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Chỉnh sửa Yêu cầu / Phàn nàn</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={context.title}
          onChange={(e) => setContext({ ...context, title: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <textarea
          value={context.description}
          onChange={(e) => setContext({ ...context, description: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="email"
          value={context.email}
          onChange={(e) => setContext({ ...context, email: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Lưu
        </button>
      </form>
    </div>
  );
};

export default ContextEdit;
