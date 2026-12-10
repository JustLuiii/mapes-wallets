import { lazy, Suspense, useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";

// Las páginas secundarias se cargan bajo demanda (code splitting).
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const TITLES = {
  "/": "Mapes's Wallets — Elegancia y Seguridad",
  "/productos": "Productos — Mapes's Wallets",
  "/pago": "Método de Pago — Mapes's Wallets",
  "/contacto": "Contacto — Mapes's Wallets",
};

function Page({ path, children }) {
  useEffect(() => {
    document.title = TITLES[path] ?? "Página no encontrada — Mapes's Wallets";
  }, [path]);
  return <Suspense fallback={<div className="container page" aria-busy="true" />}>{children}</Suspense>;
}

// HashRouter: funciona en GitHub Pages sin configurar redirecciones del servidor.
export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Page path="/"><HomePage /></Page>} />
              <Route path="productos" element={<Page path="/productos"><ProductsPage /></Page>} />
              <Route path="pago" element={<Page path="/pago"><CheckoutPage /></Page>} />
              <Route path="contacto" element={<Page path="/contacto"><ContactPage /></Page>} />
              <Route path="*" element={<Page path="*"><NotFoundPage /></Page>} />
            </Route>
          </Routes>
        </CartProvider>
      </ToastProvider>
    </HashRouter>
  );
}
