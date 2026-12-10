import { CONFIG } from "../data/config";

const formatter = new Intl.NumberFormat(CONFIG.locale, {
  style: "currency",
  currency: CONFIG.currency,
});

export const money = (n) => formatter.format(n);
