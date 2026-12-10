import { describe, expect, it } from "vitest";
import { cartTotals, couponValue } from "./pricing";
import { filterProducts } from "./catalog";
import { PRODUCTS } from "../data/products";

describe("cartTotals", () => {
  it("cobra envío por debajo del mínimo", () => {
    const t = cartTotals([{ id: "original-negro", qty: 1 }]);
    expect(t).toMatchObject({ sub: 24.99, disc: 0, ship: 5 });
    expect(t.total).toBeCloseTo(29.99);
  });

  it("aplica descuento y envío gratis desde $50 (después del descuento)", () => {
    const t = cartTotals([{ id: "original-negro", qty: 3 }], 0.1);
    expect(t.disc).toBeCloseTo(7.5);
    expect(t.ship).toBe(0);
    expect(t.total).toBeCloseTo(67.47);
  });

  it("devuelve todo en cero con el carrito vacío", () => {
    expect(cartTotals([])).toEqual({ sub: 0, disc: 0, ship: 0, total: 0 });
  });
});

describe("couponValue", () => {
  it("no distingue mayúsculas ni espacios", () => {
    expect(couponValue(" mapes10 ")).toBe(0.1);
    expect(couponValue("FALSO")).toBe(0);
  });
});

describe("filterProducts", () => {
  it("filtra por texto y por color", () => {
    expect(filterProducts(PRODUCTS, { q: "titanio" })).toHaveLength(1);
    expect(filterProducts(PRODUCTS, { color: "Negro" }).map((p) => p.id)).toEqual(["original-negro"]);
    expect(filterProducts(PRODUCTS, { q: "zzz" })).toEqual([]);
  });
});
