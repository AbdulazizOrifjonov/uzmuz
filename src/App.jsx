import { useCallback, useState } from "react";
import { STORAGE_KEYS } from "./data.js";
import {
  useHashRoute,
  usePersistedState,
  usePersistedTheme,
  useFlashTimer,
  useToast
} from "./hooks.js";
import { getProduct, navigate } from "./utils.js";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MobileDock from "./components/MobileDock.jsx";
import AuthModal from "./components/AuthModal.jsx";
import Toast from "./components/Toast.jsx";

import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import CartPage from "./pages/CartPage.jsx";

export default function App() {
  const route = useHashRoute();
  const [cart, setCart] = usePersistedState(STORAGE_KEYS.cart, []);
  const [favorites, setFavorites] = usePersistedState(STORAGE_KEYS.favorites, []);
  const [theme, setTheme] = usePersistedTheme(STORAGE_KEYS.theme);
  const flashTimer = useFlashTimer();
  const { toast, showToast } = useToast();
  const [authOpen, setAuthOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState("signin");

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const favoritesCount = favorites.length;

  const onOpenProduct = useCallback((id) => navigate(`#product/${id}`), []);

  const onToggleFavorite = useCallback((id) => {
    const product = getProduct(id);
    if (!product) return;
    setFavorites((prev) => {
      const numId = Number(id);
      if (prev.includes(numId)) {
        showToast(`"${product.brand}" mahsuloti sevimlilardan olindi.`);
        return prev.filter((item) => item !== numId);
      } else {
        showToast(`"${product.brand}" mahsuloti sevimlilarga qo'shildi.`);
        return [numId, ...prev];
      }
    });
  }, [setFavorites, showToast]);

  const onAddToCart = useCallback((id) => {
    const product = getProduct(id);
    if (!product) return;
    setCart((prev) => {
      const numId = Number(id);
      const existing = prev.find((item) => item.id === numId);
      if (existing) {
        return prev.map((item) => item.id === numId ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: numId, qty: 1 }];
    });
    showToast(`"${product.brand}" mahsuloti savatchaga qo'shildi.`);
  }, [setCart, showToast]);

  const onChangeQty = useCallback((id, delta) => {
    const numId = Number(id);
    const d = Number(delta);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === numId);
      if (!existing) return prev;
      const nextQty = existing.qty + d;
      if (nextQty <= 0) return prev.filter((item) => item.id !== numId);
      return prev.map((item) => item.id === numId ? { ...item, qty: nextQty } : item);
    });
  }, [setCart]);

  const onRemoveFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== Number(id)));
    showToast("Mahsulot savatchadan olib tashlandi.");
  }, [setCart, showToast]);

  const onClearFavorites = useCallback(() => {
    setFavorites([]);
    showToast("Sevimlilar ro'yxati tozalandi.");
  }, [setFavorites, showToast]);

  const onPlaceOrder = useCallback(() => {
    if (!cart.length) {
      showToast("Savatcha hozircha bo'sh.");
      return;
    }
    setCart([]);
    showToast("Buyurtma qabul qilindi. Tez orada bog'lanamiz.");
    navigate("#cart");
  }, [cart.length, setCart, showToast]);

  const onToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      showToast(next === "dark" ? "Tun rejimi yoqildi." : "Kun rejimi yoqildi.");
      return next;
    });
  }, [setTheme, showToast]);

  const onOpenAuth = useCallback((tab) => {
    setAuthInitialTab(tab || "signin");
    setAuthOpen(true);
  }, []);

  const onCloseAuth = useCallback(() => setAuthOpen(false), []);

  const productHandlers = {
    cart,
    favorites,
    onOpenProduct,
    onToggleFavorite,
    onAddToCart,
    onChangeQty
  };

  let pageComponent = null;
  if (route.name === "catalog") {
    pageComponent = <CatalogPage {...productHandlers} />;
  } else if (route.name === "category" || route.name === "search" || route.name === "sale") {
    pageComponent = <ListingPage route={route} {...productHandlers} />;
  } else if (route.name === "product") {
    pageComponent = <ProductPage productId={route.id} {...productHandlers} />;
  } else if (route.name === "favorites") {
    pageComponent = (
      <FavoritesPage {...productHandlers} onClearFavorites={onClearFavorites} />
    );
  } else if (route.name === "cart") {
    pageComponent = (
      <CartPage
        {...productHandlers}
        onRemoveFromCart={onRemoveFromCart}
        onPlaceOrder={onPlaceOrder}
      />
    );
  } else {
    pageComponent = <HomePage flashTimer={flashTimer} {...productHandlers} />;
  }

  return (
    <>
      <Header
        route={route}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenAuth={onOpenAuth}
        cartCount={cartCount}
        favoritesCount={favoritesCount}
      />
      <main className="page-shell">{pageComponent}</main>
      <Footer />
      <AuthModal
        open={authOpen}
        initialTab={authInitialTab}
        onClose={onCloseAuth}
        onToast={showToast}
      />
      <MobileDock route={route} cartCount={cartCount} favoritesCount={favoritesCount} />
      <Toast toast={toast} />
    </>
  );
}
