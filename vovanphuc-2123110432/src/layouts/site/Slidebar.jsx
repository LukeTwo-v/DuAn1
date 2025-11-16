import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/BannerServices"; // ⚠️ đường dẫn đúng với project của bạn
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function BannerSlider() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners();
        setBanners(data);
      } catch (error) {
        console.error("❌ Lỗi khi tải banner:", error);
      }
    };
    fetchBanners();
  }, []);

  // ⚙️ Cấu hình hiệu ứng slider
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    arrows: false,
    fade: true,
  };

  if (banners.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        🚫 Không có banner nào để hiển thị
      </div>
    );
  }

  return (
    <div className="relative max-w-7xl mx-auto mt-6 rounded-2xl overflow-hidden shadow-lg">
      <Slider {...settings}>
        {banners.map((banner) => (
          <div key={banner.id} className="relative">
            <img
              src={banner.image}
              alt={banner.title || "Banner"}
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-center text-white px-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                {banner.title || "Chào mừng bạn đến cửa hàng!"}
              </h2>
              {banner.description && (
                <p className="text-lg md:text-xl max-w-2xl drop-shadow-md">
                  {banner.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
