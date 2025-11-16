import React, { useState } from "react";
import { createOrder } from "../../../services/OrderServices";
import { useNavigate } from "react-router-dom";

export default function OrderAdd() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [total, setTotal] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [details, setDetails] = useState([{ productId: "", quantity: 1, price: 0 }]);

  const handleDetailChange = (index, field, value) => {
    const newDetails = [...details];
    newDetails[index][field] = value;
    setDetails(newDetails);
  };

  const addDetail = () => {
    setDetails([...details, { productId: "", quantity: 1, price: 0 }]);
  };

  const removeDetail = (index) => {
    const newDetails = details.filter((_, i) => i !== index);
    setDetails(newDetails);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createOrder({
        userId: Number(userId),
        total: Number(total),
        status,
        details: details.map(d => ({
          productId: Number(d.productId),
          quantity: Number(d.quantity),
          price: Number(d.price)
        }))
      });
      navigate("/admin/order");
    } catch (error) {
      console.error(error);
      alert("Error creating order");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add Order</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">User ID</label>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="border px-3 py-2 rounded w-full"
            required
          />
        </div>
        <div>
          <label className="block font-medium">Total</label>
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            className="border px-3 py-2 rounded w-full"
            required
          />
        </div>
        <div>
          <label className="block font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          >
            <option value="PENDING">PENDING</option>
            <option value="PROCESSING">PROCESSING</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>

        <div>
          <h2 className="font-medium mb-2">Order Details</h2>
          {details.map((d, index) => (
            <div key={index} className="flex gap-2 mb-2 items-center">
              <input
                type="number"
                placeholder="Product ID"
                value={d.productId}
                onChange={(e) => handleDetailChange(index, "productId", e.target.value)}
                className="border px-2 py-1 rounded w-24"
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                value={d.quantity}
                onChange={(e) => handleDetailChange(index, "quantity", e.target.value)}
                className="border px-2 py-1 rounded w-20"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={d.price}
                onChange={(e) => handleDetailChange(index, "price", e.target.value)}
                className="border px-2 py-1 rounded w-24"
                required
              />
              <button type="button" onClick={() => removeDetail(index)} className="text-red-500">
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addDetail} className="bg-gray-200 px-3 py-1 rounded">
            Add Detail
          </button>
        </div>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
