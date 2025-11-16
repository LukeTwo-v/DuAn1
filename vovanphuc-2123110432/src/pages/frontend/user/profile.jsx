  import React from "react";
  import { Link } from "react-router-dom";

  function Profile() {
    return (

        <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">Tài khoản của bạn</h2>
          <p className="mb-4 text-gray-600">Vui lòng đăng nhập hoặc đăng ký để tiếp tục</p>
          <div className="flex justify-center space-x-6">
            <Link to="/dang-nhap">
              <button className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition">
                Đăng nhập
              </button>
            </Link>
            <Link to="/dang-ky">
              <button className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 transition">
                Đăng ký
              </button>
            </Link>
          </div>
        </div>
    );
  }

  export default Profile;
