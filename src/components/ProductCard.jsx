import { formatPrice, getCategory, getDiscount, themeVars } from "../utils.js";

export default function ProductCard({
  product,
  isFavorite,
  cartLine,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty
}) {
  const category = getCategory(product.cat);
  const discount = getDiscount(product);
  const inCart = Boolean(cartLine);

  return (
    <article
      className="product-card"
      style={themeVars(product.cat)}
      onClick={() => onOpenProduct(product.id)}
    >
      <div className="product-media">
        <span className="media-pill">{category.icon} {category.label}</span>
        {discount > 0 && <span className="discount-pill">-{discount}%</span>}
        <button
          className={`favorite-btn${isFavorite ? " active" : ""}`}
          type="button"
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(product.id); }}
          aria-label="Sevimlilar"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
        <div className="emoji-wrap">{product.emoji}</div>
        {product.badge && <span className="badge-pill">{product.badge}</span>}
      </div>
      <div className="product-body">
        <div className="product-topline">
          <span>{product.brand}</span>
          <span>⭐ {product.rating}</span>
        </div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-copy">{product.short}</p>
        <div className="product-pricing">
          <div>
            <strong>{formatPrice(product.price)} so'm</strong>
            <small>{formatPrice(product.oldPrice)} so'm</small>
          </div>
          <span className="installment">💳 {formatPrice(Math.round(product.price / 12))} so'm / oy</span>
        </div>
        <div className="product-footer">
          <span className="reviews">{formatPrice(product.reviews)} sharh</span>
          {inCart ? (
            <div
              className="qty-stepper"
              role="group"
              aria-label="Mahsulot soni"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => onChangeQty(product.id, -1)}
                aria-label="Kamaytirish"
              >
                −
              </button>
              <span className="qty-value">{cartLine.qty}</span>
              <button
                type="button"
                onClick={() => onChangeQty(product.id, 1)}
                aria-label="Ko'paytirish"
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="add-cart-btn"
              type="button"
              onClick={(e) => { e.stopPropagation(); onAddToCart(product.id); }}
            >
              Savatga
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
