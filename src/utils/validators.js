import { cardBrand, digits, isExpiryValid, luhn } from "./card";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Cada regla devuelve un mensaje de error o "" si el valor es válido. */
export const rules = {
  name: (v) => (v.trim().length >= 3 ? "" : "Escribe tu nombre completo"),
  email: (v) => (EMAIL.test(v) ? "" : "Correo no válido"),
  phone: (v) => (digits(v).length >= 10 ? "" : "Teléfono de al menos 10 dígitos"),
  city: (v) => (v.trim().length >= 2 ? "" : "Indica tu ciudad"),
  address: (v) => (v.trim().length >= 5 ? "" : "Indica tu dirección"),
  holder: (v) => (v.trim().length >= 3 ? "" : "Nombre como aparece en la tarjeta"),
  card: (v) => {
    if (!cardBrand(v)) return "Solo aceptamos Visa o Mastercard";
    if (digits(v).length !== 16 || !luhn(v)) return "Número de tarjeta no válido";
    return "";
  },
  expiry: (v) => {
    if (!/^\d{2}\/\d{2}$/.test(v) || Number(v.slice(0, 2)) < 1 || Number(v.slice(0, 2)) > 12)
      return "Formato MM/AA";
    return isExpiryValid(v) ? "" : "La tarjeta está vencida";
  },
  cvv: (v) => (/^\d{3}$/.test(v) ? "" : "3 dígitos"),
  message: (v) => (v.trim().length >= 10 ? "" : "Mínimo 10 caracteres"),
};

/** Valida un objeto completo con las reglas indicadas. */
export function validate(values, fields) {
  const errors = {};
  for (const [field, rule] of Object.entries(fields)) {
    const msg = rules[rule](values[field] ?? "");
    if (msg) errors[field] = msg;
  }
  return errors;
}
