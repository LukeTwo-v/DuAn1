import Home from "../pages/frontend/home";
import ProductDetail from "../pages/frontend/product/detail";
// import các trang khác nếu cần

const siteRoutes = [
  { path: "", element: Home },               // Trang chủ
  { path: "san-pham/:id", element: ProductDetail }, // Chi tiết sản phẩm
  // { path: "gioi-thieu", element: Introduce },
  // { path: "bai-viet", element: Post },
  // { path: "bai-viet/:slug", element: PostDetail },
  // { path: "lien-he", element: Contact },
  // { path: "dang-nhap", element: Login },
  // { path: "dang-ky", element: Register },
  // { path: "thong-tin", element: Profile },
  // { path: "gio-hang", element: Cart },
  // { path: "thanh-toan", element: Checkout },
];

export default siteRoutes;
