import { useEffect, useRef, useState } from "react";
import { navigate } from "../utils.js";
import SearchSuggest from "./SearchSuggest.jsx";

export default function Header({
  route,
  theme,
  onToggleTheme,
  onOpenAuth,
  cartCount,
  favoritesCount
}) {
  const initialQuery = route.name === "search" ? route.query || "" : "";
  const [query, setQuery] = useState(initialQuery);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);
  const hideTimerRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);
  const lastScrollRef = useRef(0);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    if (document.activeElement !== inputRef.current) {
      setQuery(route.name === "search" ? route.query || "" : "");
    }
  }, [route]);

  useEffect(() => {
    function handleScroll() {
      // Only apply scroll-hiding on screens below 700px
      if (window.innerWidth >= 700) {
        setScrollHidden(false);
        return;
      }

      const currentScroll = window.scrollY;
      const scrollDelta = currentScroll - lastScrollRef.current;
      
      if (scrollDelta > 0 && currentScroll > 50) {
        // Scrolling down - hide buttons
        clearTimeout(scrollTimerRef.current);
        setScrollHidden(true);
      } else if (scrollDelta < 0) {
        // Scrolling up - show buttons
        clearTimeout(scrollTimerRef.current);
        setScrollHidden(false);
      }
      
      lastScrollRef.current = currentScroll;
    }

    function handleResize() {
      // Ensure scroll-hidden is cleared when resizing above 700px
      if (window.innerWidth >= 700) {
        setScrollHidden(false);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function openSearch(value) {
    const cleaned = (value ?? query).trim();
    if (!cleaned) {
      navigate("#catalog");
      return;
    }
    navigate(`#search/${encodeURIComponent(cleaned)}`);
  }

  function handleFocus() {
    clearTimeout(hideTimerRef.current);
    setSuggestOpen(true);
  }

  function handleBlur() {
    hideTimerRef.current = setTimeout(() => setSuggestOpen(false), 140);
  }

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    setSuggestOpen(true);
    if (route.name === "search") {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => openSearch(value), 220);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") openSearch();
    if (e.key === "Escape") setSuggestOpen(false);
  }

  return (
    <header className={`site-header${scrollHidden ? " scroll-hidden" : ""}`}>
      <div className="header-top">
        <button className="logo" type="button" onClick={() => navigate("#home")} aria-label="Bosh sahifa">
          <span className="logo-mark">u</span>
          <span className="logo-copy">
            <strong>uzum</strong>
            <span></span>
          </span>
        </button>

        <button
          className="location-badge catalog-launcher"
          type="button"
          onClick={() => navigate("#catalog")}
          aria-label="Katalog sahifasini ochish"
        >
          <div className="action-icon">🗂️</div>
          <div>
            <strong>Katalog</strong>
            <span>Barcha bo'limlarni ochish</span>
          </div>
        </button>

        <div className="search-shell">
          <div className="search-panel">
            <input
              ref={inputRef}
              className="search-input"
              type="text"
              autoComplete="off"
              placeholder="Mahsulot, brend, kategoriya yoki ehtimoliy qidiruvni yozing"
              value={query}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />
            <button className="search-button" type="button" onClick={() => openSearch()}>
              <span className="search-button-icon"> 🔎</span>
              Qidirish
            </button>
          </div>
          <SearchSuggest
            query={query}
            open={suggestOpen}
            onProductClick={(id) => {
              setSuggestOpen(false);
              navigate(`#product/${id}`);
            }}
            onCategoryClick={(slug) => {
              setSuggestOpen(false);
              if (slug === "barcha") navigate("#catalog");
              else navigate(`#category/${encodeURIComponent(slug)}`);
            }}
            onSearchAll={() => {
              setSuggestOpen(false);
              openSearch();
            }}
          />
        </div>

        <div className={`header-actions${scrollHidden ? " scroll-hidden" : ""}`}>
          <button
            className={`action-btn${route.name === "favorites" ? " active" : ""}`}
            id="favorites-trigger"
            type="button"
            onClick={() => navigate("#favorites")}
          >
            <span className="action-icon">❤️</span>
            <span className="action-copy">
              <strong>Sevimlilar</strong>
              <span>Tanlangan mahsulotlar</span>
            </span>
            <span className="action-badge" style={{ display: favoritesCount ? "flex" : "none" }}>
              {favoritesCount}
            </span>
          </button>
          <button
            className={`action-btn${route.name === "cart" ? " active" : ""}`}
            id="cart-trigger"
            type="button"
            onClick={() => navigate("#cart")}
          >
            <span className="action-icon">🛒</span>
            <span className="action-copy">
              <strong>Savatcha</strong>
              <span>Buyurtmaga tayyor</span>
            </span>
            <span className="action-badge" style={{ display: cartCount ? "flex" : "none" }}>
              {cartCount}
            </span>
          </button>
          <button
            className={`action-btn compact scroll-hide-target${scrollHidden ? " active" : ""}`}
            id="theme-trigger"
            type="button"
            onClick={onToggleTheme}
            aria-label="Tun kun rejimi"
          >
            <span className="action-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
          </button>
          <button className={`action-btn scroll-hide-target${scrollHidden ? " active" : ""}`} type="button" onClick={() => onOpenAuth()}>
            <span className="action-icon">👤</span>
            <span className="action-copy">
              <strong>Profil</strong>
              <span>Demo kabinet</span>
            </span>
          </button>
        </div>
      </div>

      <NavStrip route={route} />
    </header>
  );
}

function NavStrip({ route }) {
  const items = [
    { type: "catalog", label: "🗂️ Katalog", className: "nav-item catalog", action: () => navigate("#catalog"), isActive: route.name === "catalog" },
    { type: "home", label: "🏠 Asosiy", className: "nav-item", action: () => navigate("#home"), isActive: route.name === "home" },
    { type: "elektronika", label: "📱 Elektronika", className: "nav-item", action: () => navigate("#category/elektronika"), isActive: route.name === "category" && route.slug === "elektronika" },
    { type: "kiyim", label: "👗 Kiyim-kechak", className: "nav-item", action: () => navigate("#category/kiyim"), isActive: route.name === "category" && route.slug === "kiyim" },
    { type: "uy", label: "🏠 Uy va bog'", className: "nav-item", action: () => navigate("#category/uy"), isActive: route.name === "category" && route.slug === "uy" },
    { type: "gozallik", label: "💄 Go'zallik", className: "nav-item", action: () => navigate("#category/gozallik"), isActive: route.name === "category" && route.slug === "gozallik" },
    { type: "sport", label: "⚽ Sport", className: "nav-item", action: () => navigate("#category/sport"), isActive: route.name === "category" && route.slug === "sport" },
    { type: "oziq", label: "🍎 Oziq-ovqat", className: "nav-item", action: () => navigate("#category/oziq"), isActive: route.name === "category" && route.slug === "oziq" },
    { type: "bolalar", label: "🧸 Bolalar", className: "nav-item", action: () => navigate("#category/bolalar"), isActive: route.name === "category" && route.slug === "bolalar" },
    { type: "kitob", label: "📚 Kitoblar", className: "nav-item", action: () => navigate("#category/kitob"), isActive: route.name === "category" && route.slug === "kitob" },
    { type: "hayvon", label: "🐾 Hayvonlar", className: "nav-item", action: () => navigate("#category/hayvon"), isActive: route.name === "category" && route.slug === "hayvon" },
    { type: "sovga", label: "🎁 Sovg'alar", className: "nav-item", action: () => navigate("#category/sovga"), isActive: route.name === "category" && route.slug === "sovga" },
    { type: "sale", label: "🔥 Aksiyalar", className: "nav-item", action: () => navigate("#sale"), isActive: route.name === "sale" }
  ];

  return (
    <nav className="nav-strip">
      <div className="nav-scroller">
        {items.map((item) => (
          <button
            key={item.type}
            type="button"
            data-action={item.type === "catalog" ? "catalog" : item.type === "home" ? "home" : "category"}
            className={`${item.className}${item.isActive ? " active" : ""}`}
            onClick={item.action}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
