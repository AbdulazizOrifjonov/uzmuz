import { navigate } from "../utils.js";

export default function MobileDock({ route, cartCount, favoritesCount }) {
  return (
    <div className="mobile-dock">
      <button
        type="button"
        className={`dock-btn${route.name === "home" ? " active" : ""}`}
        onClick={() => navigate("#home")}
      >
        <span>🏠</span>
        <span>Asosiy</span>
      </button>
      <button
        type="button"
        className={`dock-btn${route.name === "catalog" ? " active" : ""}`}
        onClick={() => navigate("#catalog")}
      >
        <span>🗂️</span>
        <span>Katalog</span>
      </button>
      <button
        type="button"
        className={`dock-btn${route.name === "favorites" ? " active" : ""}`}
        onClick={() => navigate("#favorites")}
      >
        <span>❤️</span>
        <span>Sevimli</span>
        <span className="dock-badge" style={{ display: favoritesCount ? "flex" : "none" }}>
          {favoritesCount}
        </span>
      </button>
      <button
        type="button"
        className={`dock-btn${route.name === "cart" ? " active" : ""}`}
        onClick={() => navigate("#cart")}
      >
        <span>🛒</span>
        <span>Savat</span>
        <span className="dock-badge" style={{ display: cartCount ? "flex" : "none" }}>
          {cartCount}
        </span>
      </button>
    </div>
  );
}
