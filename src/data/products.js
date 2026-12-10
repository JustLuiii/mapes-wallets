import black1 from "../assets/images/unnamed-5.jpg";
import black2 from "../assets/images/unnamed.jpg";
import black3 from "../assets/images/unnamed-4.jpg";
import black4 from "../assets/images/unnamed-6.jpg";
import gray1 from "../assets/images/unnamed-2.jpg";
import gray2 from "../assets/images/foto-3.jpg";

const SPECS = [
  ["Material", "Aluminio anodizado"],
  ["Capacidad", "Hasta 6 tarjetas"],
  ["Protección", "Bloqueo RFID / NFC"],
  ["Mecanismo", "Pop-up con gatillo"],
  ["Medidas", "10.5 × 6.8 × 0.9 cm"],
];

/** Catálogo. Para agregar un producto, añade un objeto a esta lista. */
export const PRODUCTS = [
  {
    id: "original-negro",
    name: "Mapes's Wallet Original",
    color: "Negro",
    colorHex: "#111111",
    price: 24.99,
    stock: 12,
    badge: "Más vendido",
    short: "Aluminio negro mate, bloqueo RFID y expulsión de tarjetas con un clic.",
    images: [black1, black2, black3, black4],
    specs: SPECS,
  },
  {
    id: "original-titanio",
    name: "Mapes's Wallet Original",
    color: "Gris Titanio",
    colorHex: "#5b6570",
    price: 24.99,
    stock: 5,
    badge: "Nuevo",
    short: "El mismo diseño minimalista en un acabado gris titanio.",
    images: [gray1, gray2],
    specs: SPECS,
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
