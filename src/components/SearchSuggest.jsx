import { formatPrice, getSearchSuggestions } from "../utils.js";

export default function SearchSuggest({ query, open, onProductClick, onCategoryClick, onSearchAll }) {
  if (!open) return null;
  const cleaned = query.trim();
  if (!cleaned) return null;

  const { products: matchedProducts, categories: matchedCategories } = getSearchSuggestions(cleaned);
  const hasMatches = matchedProducts.length > 0 || matchedCategories.length > 0;

  return (
    <div className="search-suggest open">
      <div className="suggest-card">
        <div className="suggest-header">
          <span>Tezkor tavsiyalar</span>
          <span>"{cleaned}"</span>
        </div>

        {matchedCategories.length > 0 && (
          <div className="suggest-section">
            <div className="suggest-title">Mos kategoriyalar</div>
            {matchedCategories.map((category) => (
              <button
                key={category.slug}
                type="button"
                className="suggest-item"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onCategoryClick(category.slug)}
              >
                <span className="suggest-emoji">{category.icon}</span>
                <span className="suggest-copy">
                  <strong>{category.label}</strong>
                  <span>{category.tagline}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {matchedProducts.length > 0 && (
          <div className="suggest-section">
            <div className="suggest-title">O'xshash mahsulotlar</div>
            {matchedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                className="suggest-item"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onProductClick(product.id)}
              >
                <span className="suggest-emoji">{product.emoji}</span>
                <span className="suggest-copy">
                  <strong>{product.name}</strong>
                  <span>{product.brand} · {formatPrice(product.price)} so'm</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {!hasMatches && (
          <div className="suggest-section">
            <div className="suggest-title">Mos variant topilmadi</div>
            <button
              type="button"
              className="suggest-item"
              onMouseDown={(e) => e.preventDefault()}
              onClick={onSearchAll}
            >
              <span className="suggest-emoji">✨</span>
              <span className="suggest-copy">
                <strong>To'liq qidiruv natijasini ochish</strong>
                <span>Baribir umumiy natijalarni ko'rib chiqishingiz mumkin.</span>
              </span>
            </button>
          </div>
        )}

        <div className="suggest-foot">
          <button
            type="button"
            className="suggest-all"
            onMouseDown={(e) => e.preventDefault()}
            onClick={onSearchAll}
          >
            "{cleaned}" bo'yicha barcha natijalarni ko'rish
          </button>
        </div>
      </div>
    </div>
  );
}
