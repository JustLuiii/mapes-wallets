import { describe, expect, it } from "vitest";
import { cartReducer } from "./cartReducer";
import { getProduct } from "../data/products";

const stock = getProduct("original-titanio").stock;

describe("cartReducer", () => {
  it("agrega productos y suma cantidades", () => {
    let s = cartReducer([], { type: "add", id: "original-negro" });
    s = cartReducer(s, { type: "add", id: "original-negro", qty: 2 });
    expect(s).toEqual([{ id: "original-negro", qty: 3 }]);
  });

  it("no supera el stock disponible", () => {
    const s = cartReducer([], { type: "add", id: "original-titanio", qty: 99 });
    expect(s[0].qty).toBe(stock);
  });

  it("ignora productos que no existen", () => {
    expect(cartReducer([], { type: "add", id: "no-existe" })).toEqual([]);
  });

  it("elimina el producto al poner cantidad 0", () => {
    const s = cartReducer([{ id: "original-negro", qty: 2 }], { type: "setQty", id: "original-negro", qty: 0 });
    expect(s).toEqual([]);
  });

  it("limpia datos inválidos al hidratar desde localStorage", () => {
    const s = cartReducer([], {
      type: "hydrate",
      items: [{ id: "original-negro", qty: 1 }, { id: "viejo", qty: 2 }, { id: "original-titanio", qty: 0 }],
    });
    expect(s).toEqual([{ id: "original-negro", qty: 1 }]);
    expect(cartReducer([], { type: "hydrate", items: null })).toEqual([]);
  });
});
