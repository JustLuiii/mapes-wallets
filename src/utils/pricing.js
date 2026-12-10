import { CONFIG } from "../data/config";
import { getProduct } from "../data/products";

export const cartCount = (items) => items.reduce((s, i) => s + i.qty, 0);

export const cartSubtotal = (items) =>
  items.reduce((s, i) => s + (getProduct(i.id)?.price ?? 0) * i.qty, 0);

/** Calcula subtotal, descuento, envío y total. `discount` va de 0 a 1. */
export function cartTotals(items, discount = 0, config = CONFIG) {
  const sub = cartSubtotal(items);
  const disc = Math.round(sub * discount * 100) / 100;
  const afterDiscount = sub - disc;
  const ship = sub === 0 || afterDiscount >= config.freeShippingFrom ? 0 : config.shippingCost;
  return { sub, disc, ship, total: afterDiscount + ship };
}

/** Devuelve el porcentaje del cupón (0.1 = 10 %) o 0 si no existe. */
export const couponValue = (code, config = CONFIG) =>
  config.coupons[code.trim().toUpperCase()] ?? 0;
