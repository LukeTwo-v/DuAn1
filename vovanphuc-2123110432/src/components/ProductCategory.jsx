import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMG_URL } from "../services/config";


/**
 * Hiển thị một danh mục + tối đa 10 sản phẩm đầu tiên của danh mục đó
 * @param {{ category: { cateid: number, catename: string, description?: string } }} props
 */
const ProductCategory = ({ category }) => {
  const [products, setProducts] = useState([]);

  // Khi prop category đổi, gọi API lấy danh sách sản phẩm thuộc danh mục
  useEffect(() => {
    if (!category?.cateid) return;

    (async () => {
      try {
        // Giả sử backend có endpoint /products?cateid=...&page=0&limit=10
        const result = await ProductServices.getByCategory(category.cateid, 0, 10);
        setProducts(result);
      } catch (err) {
        console.error("Lỗi tải sản phẩm theo danh mục:", err);
      }
    })();
  }, [category]);

  return (
    <section className="mb-10">
      {/* Tiêu đề + nút “xem thêm” */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{category?.catename}</h2>
        <Link
          to={`/danh-muc/${category?.cateid}`}
          className="text-blue-600 hover:underline whitespace-nowrap"
        >
          Xem tất cả
        </Link>
      </div>

      {/* Danh sách sản phẩm */}
      {products?.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.proid ?? product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="italic text-gray-500">Chưa có sản phẩm trong danh mục này.</p>
      )}
    </section>
  );
};

export default ProductCategory;
