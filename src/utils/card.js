/** Utilidades de tarjeta: formato, marca y validación. */

export const digits = (s) => s.replace(/\D/g, "");

export function cardBrand(number) {
  const n = digits(number);
  if (/^4/.test(n)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "mastercard";
  return "";
}

/** Algoritmo de Luhn: detecta errores de tipeo en números de tarjeta. */
export function luhn(number) {
  const n = digits(number);
  if (n.length < 13) return false;
  let sum = 0;
  for (let i = 0; i < n.length; i++) {
    let d = Number(n[n.length - 1 - i]);
    if (i % 2) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

export const formatCardNumber = (v) =>
  digits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

/** Convierte "1229" en "12/29" mientras el usuario escribe. */
export function formatExpiry(value, deleting = false) {
  let v = digits(value).slice(0, 4);
  if (v.length === 1 && Number(v) > 1) v = "0" + v;
  if (v.length >= 3 || (v.length === 2 && !deleting)) v = `${v.slice(0, 2)}/${v.slice(2)}`;
  return v;
}

export function isExpiryValid(value, now = new Date()) {
  const m = value.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return false;
  const month = Number(m[1]);
  if (month < 1 || month > 12) return false;
  const firstDayAfter = new Date(2000 + Number(m[2]), month, 1);
  return firstDayAfter > now;
}
