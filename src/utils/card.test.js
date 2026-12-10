import { describe, expect, it } from "vitest";
import { cardBrand, formatCardNumber, formatExpiry, isExpiryValid, luhn } from "./card";

describe("cardBrand", () => {
  it("detecta Visa y Mastercard", () => {
    expect(cardBrand("4242 4242")).toBe("visa");
    expect(cardBrand("5555555555554444")).toBe("mastercard");
    expect(cardBrand("2221000000000009")).toBe("mastercard");
  });
  it("devuelve vacío para otras marcas", () => {
    expect(cardBrand("378282246310005")).toBe(""); // Amex
  });
});

describe("luhn", () => {
  it("acepta números de prueba válidos", () => {
    expect(luhn("4242 4242 4242 4242")).toBe(true);
    expect(luhn("5555555555554444")).toBe(true);
  });
  it("rechaza números con un dígito cambiado o muy cortos", () => {
    expect(luhn("4242424242424241")).toBe(false);
    expect(luhn("4242")).toBe(false);
  });
});

describe("formatos", () => {
  it("agrupa el número de tarjeta de 4 en 4", () => {
    expect(formatCardNumber("4242abc424242424242999")).toBe("4242 4242 4242 4242");
  });
  it("formatea la fecha mientras se escribe", () => {
    expect(formatExpiry("1229")).toBe("12/29");
    expect(formatExpiry("4")).toBe("04/"); // un mes > 1 se completa con 0
    expect(formatExpiry("12")).toBe("12/");
    expect(formatExpiry("12", true)).toBe("12");
  });
});

describe("isExpiryValid", () => {
  const now = new Date(2026, 10, 5); // 5 nov 2026
  it("acepta el mes actual y fechas futuras", () => {
    expect(isExpiryValid("11/26", now)).toBe(true);
    expect(isExpiryValid("01/30", now)).toBe(true);
  });
  it("rechaza fechas vencidas o mal formadas", () => {
    expect(isExpiryValid("10/26", now)).toBe(false);
    expect(isExpiryValid("13/30", now)).toBe(false);
    expect(isExpiryValid("1230", now)).toBe(false);
  });
});
