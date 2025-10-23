import { createContext, useReducer, useEffect } from "react";

const CartContext = createContext();

/* --------------------- reducer helpers --------------------- */
function addOrMerge(list, product, qty) {
  const idx = list.findIndex((it) => it.id === product.id);
  if (idx > -1) {
    const newList = [...list];
    newList[idx].qty += qty;
    return newList;
  }
  return [...list, { ...product, qty }];
}
/* -------------------------- reducer ------------------------ */
function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return addOrMerge(state, action.payload.product, action.payload.qty);
    case "REMOVE":
      return state.filter((it) => it.id !== action.payload.id);
    case "UPDATE_QTY":
      return state.map((it) =>
        it.id === action.payload.id ? { ...it, qty: action.payload.qty } : it
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    reducer,
    [],
    () => JSON.parse(localStorage.getItem("cart") || "[]")
  );

  /* sync LocalStorage */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* actions */
  const addItem = (product, qty = 1) =>
    dispatch({ type: "ADD", payload: { product, qty } });
  const removeItem = (id) => dispatch({ type: "REMOVE", payload: { id } });
  const updateQty = (id, qty) =>
    dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalItems = cart.reduce((s, it) => s + it.qty, 0);
  const totalPrice = cart.reduce(
    (s, it) => s + it.qty * (it.price_sale || it.price_buy),
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
