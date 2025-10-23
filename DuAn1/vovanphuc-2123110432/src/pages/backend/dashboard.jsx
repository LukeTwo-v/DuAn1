import React from "react";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-gray-800 text-white px-6 py-4 shadow border-b border-gray-700">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      </header>

      {/* Content Area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white text-gray-900 p-4 border-r border-gray-300">
          <h2 className="text-xl font-bold mb-6 text-gray-800 border-b border-gray-300 pb-2">QUẢN TRỊ</h2>
          <nav className="space-y-3">
            <a href="/admin/banner" className="block px-2 py-1 rounded hover:bg-gray-200">Banner</a>
            <a href="/admin/category" className="block px-2 py-1 rounded hover:bg-gray-200">Category</a>
            <a href="/admin/brand" className="block px-2 py-1 rounded hover:bg-gray-200">Brand</a>
            <a href="/admin/contact" className="block px-2 py-1 rounded hover:bg-gray-200">Contact</a>
            <a href="/admin/menu" className="block px-2 py-1 rounded hover:bg-gray-200">Menu</a>
            <a href="/admin/order" className="block px-2 py-1 rounded hover:bg-gray-200">Order</a>
            <a href="/admin/post" className="block px-2 py-1 rounded hover:bg-gray-200">Post</a>
            <a href="/admin/product" className="block px-2 py-1 rounded hover:bg-gray-200">Product</a>
            <a href="/admin/topic" className="block px-2 py-1 rounded hover:bg-gray-200">Topic</a>
            <a href="/admin/user" className="block px-2 py-1 rounded hover:bg-gray-200">User</a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-white border-l border-gray-300 shadow-inner">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 text-center py-4 border-t border-gray-700">
        &copy; {new Date().getFullYear()} My Company - Admin Panel
      </footer>
    </div>
  );
};

export default DashboardLayout;