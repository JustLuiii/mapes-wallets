<div align="center">

# Mapes's Wallets

**Responsive e-commerce front end for a minimalist RFID-blocking wallet brand**

[![Live demo](https://img.shields.io/badge/demo-live-111111?style=for-the-badge)](https://justluiii.github.io/mapes-wallets/)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

**[View live demo →](https://justluiii.github.io/mapes-wallets/)**

![Mobile views](docs/screenshots/movil.png)

</div>

## About

Mapes's Wallets started as one of my first websites, built with plain HTML and CSS. I rebuilt it from scratch in **React** as a working online store: cart, product catalog, checkout with card validation, and an interactive product demo. The design stays faithful to the original: monochrome palette, serif typography, and the "brutalist" hard shadow.

> This is a portfolio demo. No real payments are processed and no card data is stored.
> Test card: `4242 4242 4242 4242` · Coupon: `MAPES10`

## Features

| | |
|---|---|
| **Shopping cart** | Global state with `Context` + `useReducer`, persisted in `localStorage`, synced across tabs, respects stock limits |
| **Catalog** | Search, color filter and sorting, all kept in the URL (`useSearchParams`), so links can be shared |
| **Quick view** | Native `<dialog>` with an image gallery, color variants and a quantity selector |
| **Checkout** | Animated card preview that flips on CVV, auto-formatting, Visa/Mastercard detection, **Luhn** validation, coupons and free-shipping rules |
| **Forms** | Reusable `useForm` hook with declarative validation rules |
| **Interactive demo** | Shows how the pop-up mechanism ejects cards and how RFID blocking stops a scan |
| **Performance** | Route-based code splitting with `React.lazy` + `Suspense`, optimized images |
| **Accessibility** | Semantic HTML, `aria-*`, skip link, `inert` on closed panels, `Esc` to close, `prefers-reduced-motion` |

## Screenshots

| Home | Product quick view |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Quick view](docs/screenshots/modal.png) |

| Checkout | Cart |
|---|---|
| ![Checkout](docs/screenshots/checkout.png) | ![Cart](docs/screenshots/carrito.png) |

| Catalog | Interactive demo |
|---|---|
| ![Catalog](docs/screenshots/productos.png) | ![Demo](docs/screenshots/demo.png) |

## Tech stack

- **React 19** and **React Router 7**
- **Vite** for development and builds
- **JavaScript (ES2023)** and **CSS3** (Grid, Flexbox, custom properties, no UI framework)
- **Vitest** for unit tests and **ESLint** for linting
- **GitHub Actions** deploys the site to GitHub Pages on every push

## Project structure

```
src/
├── components/
│   ├── layout/      Header, Sidebar, CartDrawer, Footer, Layout
│   ├── home/        Hero, Showcase, WalletDemo, Gallery, Faq
│   ├── products/    ProductCard, ProductModal
│   ├── checkout/    CardPreview, OrderSummary, Confirmation
│   └── Field, Icon, Lightbox, MapEmbed, Reveal
├── context/         CartContext + cartReducer, ToastContext
├── hooks/           useForm, useReveal, useOverlay
├── pages/           Home, Products, Checkout, Contact, NotFound
├── utils/           card, pricing, catalog, validators, format (+ tests)
├── data/            products, config
└── styles/          global.css
```

## Getting started

```bash
git clone https://github.com/JustLuiii/mapes-wallets.git
cd mapes-wallets
npm install
npm run dev
```

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run unit tests (Vitest) |
| `npm run lint` | Lint the code (ESLint) |
| `npm run build` | Production build in `dist/` |

## Author

**Luis Acevedo**, Full-Stack Developer · Santo Domingo, Dominican Republic
[GitHub](https://github.com/JustLuiii)
