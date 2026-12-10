import { getProduct } from "../data/products";

/**
 * Reducer puro del carrito. Estado: [{ id, qty }].
 * Respeta el stock de cada producto y descarta ids desconocidos.
 */
export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const product = getProduct(action.id);
      if (!product) return state;
      const current = state.find((i) => i.id === action.id)?.qty ?? 0;
      const qty = Math.min(product.stock, current + (action.qty ?? 1));
      if (qty === current) return state;
      return current
        ? state.map((i) => (i.id === action.id ? { ...i, qty } : i))
        : [...state, { id: action.id, qty }];
    }
    case "setQty": {
      const product = getProduct(action.id);
      if (!product || action.qty <= 0) return state.filter((i) => i.id !== action.id);
      return state.map((i) =>
        i.id === action.id ? { ...i, qty: Math.min(action.qty, product.stock) } : i
      );
    }
    case "remove":
      return state.filter((i) => i.id !== action.id);
    case "clear":
      return [];
    case "hydrate":
      return Array.isArray(action.items)
        ? action.items.filter((i) => getProduct(i.id) && i.qty > 0)
        : [];
    default:
      return state;
  }
}
