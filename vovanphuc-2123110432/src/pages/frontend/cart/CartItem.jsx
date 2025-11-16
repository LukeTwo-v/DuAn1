// import { useContext } from "react";
// import { Link } from "react-router-dom";
// // import CartContext from "../contexts/CartContext";
// // import { IMG_URL } from "../services/config";

// const formatCurrency = (v) => Number(v ?? 0).toLocaleString("vi-VN") + " ₫";

// export default function CartItem({ item }) {
//   const { updateQty, removeItem } = useContext(CartContext);

//   const price = item.price_sale || item.price_buy;

//   return (
//     <div className="flex gap-4 py-4 border-b">
//       <img
//         src={item.thumbnail ? IMG_URL + "product/" + item.thumbnail : "/no-image.png"}
//         alt={item.name}
//         className="w-24 h-24 object-cover rounded"
//       />

//       <div className="flex-1">
//         <h3 className="font-semibold">
//           <Link to={`/san-pham/${item.slug}`}>{item.name}</Link>
//         </h3>
//         <p className="text-red-600 font-bold">{formatCurrency(price)}</p>

//         {/* qty controls */}
//         <div className="flex items-center gap-2 mt-2">
//           <button
//             className="px-2 py-1 border rounded"
//             onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
//           >
//             -
//           </button>
//           <input
//             type="number"
//             min={1}
//             value={item.qty}
//             onChange={(e) => updateQty(item.id, Math.max(1, +e.target.value))}
//             className="w-12 text-center border rounded"
//           />
//           <button
//             className="px-2 py-1 border rounded"
//             onClick={() => updateQty(item.id, item.qty + 1)}
//           >
//             +
//           </button>
//           <button
//             className="ml-4 text-red-600 underline"
//             onClick={() => removeItem(item.id)}
//           >
//             Xoá
//           </button>
//         </div>
//       </div>

//       {/* subtotal */}
//       <div className="w-24 text-right font-bold">
//         {formatCurrency(price * item.qty)}
//       </div>
//     </div>
//   );
// }
