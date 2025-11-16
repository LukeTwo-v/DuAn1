import React, { useEffect, useState } from "react";
import {
  getBannerById,
  updateBanner,
  uploadBannerImage,
} from "../../../services/BannerServices";
import { useNavigate, useParams } from "react-router-dom";

const BannerEdit = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ title: "", link: "", image: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadBanner();
  }, [id]);

  const loadBanner = async () => {
    const data = await getBannerById(id);
    setForm(data);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setLoading(true);
      const imageUrl = await uploadBannerImage(file);
      setForm({ ...form, image: imageUrl });
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateBanner(id, form);
    alert("✅ Cập nhật banner thành công!");
    navigate("/admin/banner");
  };

  return (
    <div className="container mt-4">
      <h3 className="fw-bold text-warning mb-3">✏️ Chỉnh sửa Banner</h3>
      <form
        onSubmit={handleSubmit}
        className="card p-4 shadow-sm bg-light rounded-3"
      >
        <div className="mb-3">
          <label className="form-label">Tiêu đề</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="form-control"
            placeholder="Nhập tiêu đề banner"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Liên kết</label>
          <input
            type="text"
            name="link"
            value={form.link}
            onChange={handleChange}
            className="form-control"
            placeholder="Nhập link liên kết"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Ảnh banner</label>
          <input
            type="file"
            onChange={handleUpload}
            className="form-control"
            accept="image/*"
          />
          {loading && <p className="text-info mt-2">Đang tải ảnh...</p>}
          {form.image && (
            <div className="mt-3">
              <img
                src={form.image}
                alt="preview"
                className="rounded border"
                style={{ width: "250px", objectFit: "cover" }}
                onError={(e) => (e.target.src = "/no-image.png")}
              />
            </div>
          )}
        </div>

        <div className="d-flex justify-content-between mt-4">
          <button type="submit" className="btn btn-primary">
            💾 Lưu thay đổi
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/banner")}
            className="btn btn-secondary"
          >
            🔙 Quay lại
          </button>
        </div>
      </form>
    </div>
  );
};

export default BannerEdit;
