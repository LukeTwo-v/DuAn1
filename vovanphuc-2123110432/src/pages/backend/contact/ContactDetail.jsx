import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getContextById } from "../../../services/Context";

const ContactDetail = () => {
  const { id } = useParams();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const data = await getContextById(id);
        setContact(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchContact();
  }, [id]);

  if (!contact) return <p className="text-center mt-10">Đang tải...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold mb-4 text-gray-700">{contact.title}</h1>
      <div className="mb-4">
        <span className="font-semibold text-gray-600">Email:</span> {contact.email}
      </div>
      <div className="mb-4">
        <span className="font-semibold text-gray-600">Trạng thái:</span>
        <span className={`ml-2 px-2 py-1 rounded text-white ${
          contact.status === "PENDING" ? "bg-yellow-500" :
          contact.status === "RESOLVED" ? "bg-green-500" :
          "bg-red-500"
        }`}>
          {contact.status}
        </span>
      </div>
      <div className="mb-4">
        <span className="font-semibold text-gray-600">Nội dung:</span>
        <p className="mt-2 p-3 bg-gray-100 rounded">{contact.description}</p>
      </div>
      <Link
        to="/contact"
        className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Quay lại danh sách
      </Link>
    </div>
  );
};

export default ContactDetail;
