import { categories } from "../data.js";
import { navigate } from "../utils.js";

export default function CatalogPreview() {
  return (
    <section className="catalog-flyout">
      <div className="catalog-head">
        <div>
          <h3>Katalog bo'limlari</h3>
          <p>Navbar ichidagi yangi Katalog tugmasi barcha bo'limlarni bir joydan ko'rsatadi.</p>
        </div>
        <button className="link-btn" type="button" onClick={() => navigate("#catalog")}>
          To'liq katalog
        </button>
      </div>
      <div className="catalog-grid">
        {categories.filter((item) => item.slug !== "barcha").map((category) => (
          <button
            key={category.slug}
            type="button"
            className="catalog-item"
            onClick={() => navigate(`#category/${encodeURIComponent(category.slug)}`)}
          >
            <span className="pill-icon">{category.icon}</span>
            <span>
              <strong>{category.label}</strong>
              <span>{category.tagline}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
