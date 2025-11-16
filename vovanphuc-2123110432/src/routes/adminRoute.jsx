import DashboardHome from "../pages/backend/DashboardHome";
import { BannerAdd, BannerEdit, BannerList } from "../pages/backend/banner";
import { BrandAdd, BrandEdit, BrandList } from "../pages/backend/brand";
import { CategoryAdd, CategoryEdit, CategoryList } from "../pages/backend/category";
import { ContactAdd, ContactEdit, ContactList } from "../pages/backend/contact";
import ContactDetail from "../pages/backend/contact/ContactDetail";
import { ProductAdd, ProductEdit, ProductList } from "../pages/backend/product";
import { PostAdd, PostEdit, PostList } from "../pages/backend/post";
import { TopicAdd, TopicEdit, TopicList } from "../pages/backend/topic";
import { UserAdd, UserEdit, UserList } from "../pages/backend/user";
import { OrderAdd, OrderEdit, OrderList } from "../pages/backend/order";
import { MenuAdd, MenuEdit, MenuList } from "../pages/backend/menu";
import { PaymentList } from "../pages/backend/Payment";
import LoginAdmin from "../pages/backend/login"; // ✅ thêm login admin
import PrivateRoute from "../components/PrivateRoute"; // ✅ bảo vệ route admin

const adminRoutes = [
  // 🧩 Trang đăng nhập admin
  { path: "login", element: <LoginAdmin /> },

  // 🧩 Dashboard (bắt buộc phải đăng nhập)
  {
    path: "",
    element: (
      <PrivateRoute>
        <DashboardHome />
      </PrivateRoute>
    ),
  },

  // Banner
  { path: "banner", element: <BannerList /> },
  { path: "banner/add", element: <BannerAdd /> },
  { path: "banner/edit/:id", element: <BannerEdit /> },

  // Brand
  { path: "brand", element: <BrandList /> },
  { path: "brand/add", element: <BrandAdd /> },
  { path: "brand/edit/:id", element: <BrandEdit /> },

  // Category
  { path: "category", element: <CategoryList /> },
  { path: "category/add", element: <CategoryAdd /> },
  { path: "category/edit/:id", element: <CategoryEdit /> },

  // Contact
  { path: "contact", element: <ContactList /> },
  { path: "contact/add", element: <ContactAdd /> },
  { path: "contact/edit/:id", element: <ContactEdit /> },
  { path: "contact/detail/:id", element: <ContactDetail /> }, // ✅ xem chi tiết

  // Product
  { path: "product", element: <ProductList /> },
  { path: "product/add", element: <ProductAdd /> },
  { path: "product/edit/:id", element: <ProductEdit /> },

  // Post
  { path: "post", element: <PostList /> },
  { path: "post/add", element: <PostAdd /> },
  { path: "post/edit/:id", element: <PostEdit /> },

  // Topic
  { path: "topic", element: <TopicList /> },
  { path: "topic/add", element: <TopicAdd /> },
  { path: "topic/edit/:id", element: <TopicEdit /> },

  // User
  { path: "user", element: <UserList /> },
  { path: "user/add", element: <UserAdd /> },
  { path: "user/edit/:id", element: <UserEdit /> },

  // Order
  { path: "order", element: <OrderList /> },
  { path: "order/add", element: <OrderAdd /> },
  { path: "order/edit/:id", element: <OrderEdit /> },

  // Menu
  { path: "menu", element: <MenuList /> },
  { path: "menu/add", element: <MenuAdd /> },
  { path: "menu/edit/:id", element: <MenuEdit /> },

  // Payment
  { path: "payment", element: <PaymentList /> },
];

export default adminRoutes;
