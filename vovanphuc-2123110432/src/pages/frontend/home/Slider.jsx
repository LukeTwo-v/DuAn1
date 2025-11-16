import React, { useEffect, useState } from "react";
import { getAllBanners } from "../../../services/BannerServices"; // ⚠️ đổi đúng đường dẫn của bạn

export default function BannerSlider() {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 🔹 Lấy danh sách banner
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners();
        setBanners(data.filter((b) => b.status === "ACTIVE"));
      } catch (error) {
        console.error("❌ Lỗi khi tải banner:", error);
      }
    };
    fetchBanners();
  }, []);

  // 🔹 Tự động chuyển ảnh
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000); // 4 giây đổi ảnh
    return () => clearInterval(interval);
  }, [banners]);

  if (banners.length === 0)
    return <div className="text-center text-gray-500 p-10">Đang tải banner...</div>;

  return (
    <div className="relative w-full h-[250px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-2xl shadow-lg">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          width: `${banners.length * 100}%`,
        }}
      >
        {banners.map((banner) => (
          <img
            key={banner.id}
            src={banner.image}
            alt={banner.title || ""}
            className="w-full h-[250px] md:h-[400px] lg:h-[500px] object-cover flex-shrink-0"
          />
        ))}
      </div>

      {/* 🔸 Dấu chấm nhỏ (vị trí ảnh) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {banners.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              i === currentIndex ? "bg-white scale-125" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
