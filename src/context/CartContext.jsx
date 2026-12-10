import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { cartReducer } from "./cartReducer";
import { cartCount, cartSubtotal } from "../utils/pricing";
import { getProduct } from "../data/products";

const STORAGE_KEY = "mapes-cart";
const CartContext = createContext(null);

function loadCart() {
  try {
    return cartReducer([], { type: "hydrate", items: JSON.parse(localStorage.getItem(STORAGE_KEY)) });
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart);
  const [isOpen, setOpen] = useState(false);

  // Persistir en localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Sincronizar entre pestañas
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) dispatch({ type: "hydrate", items: JSON.parse(e.newValue || "[]") });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /** Devuelve false si no se pudo agregar por falta de stock. */
  const add = useCallback(
    (id, qty = 1) => {
      const current = items.find((i) => i.id === id)?.qty ?? 0;
      if (current >= (getProduct(id)?.stock ?? 0)) return false;
      dispatch({ type: "add", id, qty });
      return true;
    },
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
      add,
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      remove: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [items, add, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
