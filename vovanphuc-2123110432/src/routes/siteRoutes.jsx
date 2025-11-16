import Home from "../pages/frontend/home";
import ProductDetail from "../pages/frontend/product/detail";
import Login from "../pages/frontend/user/login";
import Cart from "../pages/frontend/cart/index";
import Checkout from "../pages/frontend/cart/checkout";
import Post from "../pages/frontend/post/index";
import PostDetail from "../pages/frontend/post/detail";
import Register from "../pages/frontend/user/register";
import ProductList from "../pages/frontend/home/ProductList";
const siteRoutes = [
  { path: "", element: <Home /> },               // Trang chủ
  { path: "san-pham/:id", element: <ProductDetail /> }, // Chi tiết sản phẩm
  { path: "dang-nhap", element: <Login /> },    // Đăng nhập
  { path: "gio-hang", element: <Cart /> },      // Giỏ hàng
  // { path: "gioi-thieu", element: <Introduce /> },
  { path: "bai-viet", element: <Post /> },
  { path: "bai-viet/:id", element: <PostDetail /> },
  { path: "dang-ky", element: <Register /> },
  // { path: "thong-tin", element: <Profile /> },
  { path: "thanh-toan", element: <Checkout /> }
];

export default siteRoutes;
