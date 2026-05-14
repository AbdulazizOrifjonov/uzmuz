import { categories } from "../data.js";
import { navigate } from "../utils.js";

export default function CategoryRibbon({ activeSlug }) {
  return (
    <div className="category-ribbon">
      {categories.map((category) => (
        <button
          key={category.slug}
          type="button"
          className={`category-pill${activeSlug === category.slug ? " active" : ""}`}
          onClick={() => {
            if (category.slug === "barcha") navigate("#catalog");
            else navigate(`#category/${encodeURIComponent(category.slug)}`);
          }}
        >
          <span className="pill-icon">{category.icon}</span>
          <span>
            <strong>{category.label}</strong>
            <small>{category.tagline}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
