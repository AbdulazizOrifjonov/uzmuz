import {
  getProduct,
  getCategory,
  getDiscount,
  formatPrice,
  relatedProducts,
  themeVars,
  navigate
} from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function ProductPage({
  productId,
  cart,
  favorites,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty
}) {
  const product = getProduct(productId);

  if (!product) {
    return (
      <section className="page active">
        <EmptyState
          title="Mahsulot topilmadi"
          copy="Bu mahsulot o'chirilgan yoki route noto'g'ri bo'lishi mumkin."
          primaryAction="catalog"
          primaryLabel="Katalog"
          secondaryAction="sale"
          secondaryLabel="Aksiyalar"
        />
      </section>
    );
  }

  const category = getCategory(product.cat);
  const cartLine = cart.find((item) => item.id === product.id);
  const isFavorite = favorites.includes(product.id);
  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <div className="breadcrumbs" style={{ marginBottom: 14 }}>
        <button className="crumb-link" type="button" onClick={() => navigate("#home")}>Asosiy</button>
        <span>/</span>
        <button className="crumb-link" type="button" onClick={() => navigate("#catalog")}>Katalog</button>
        <span>/</span>
        <button
          className="crumb-link"
          type="button"
          onClick={() => navigate(`#category/${encodeURIComponent(product.cat)}`)}
        >
          {category.label}
        </button>
        <span>/</span>
        <span>{product.brand}</span>
      </div>

      <section className="product-layout">
        <article className="surface product-visual" style={themeVars(product.cat)}>
          <div className="product-stage">
            <span className="stage-pill">{category.icon} {category.label}</span>
            <button
              className={`favorite-btn large${isFavorite ? " active" : ""}`}
              type="button"
              onClick={() => onToggleFavorite(product.id)}
            >
              {isFavorite ? "♥" : "♡"}
            </button>
            <div className="stage-emoji">{product.emoji}</div>
          </div>
          <div className="visual-thumbs">
            <div className="thumb-card">
              <strong>{product.brand}</strong>
              <span>Brend statusi va premium taqdimot bloklari.</span>
            </div>
            <div className="thumb-card">
              <strong>{product.stock} dona</strong>
              <span>Omborda mavjud va real stock sifatida ko'rsatiladi.</span>
            </div>
            <div className="thumb-card">
              <strong>{product.fast ? "Bugun" : "1-2 kun"}</strong>
              <span>{product.fast ? "Tez yetkazish yoqilgan." : "Standart yetkazish rejimi."}</span>
            </div>
          </div>
        </article>

        <article className="surface product-panel">
          <span className="eyebrow">{product.brand} · {category.label}</span>
          <h1 className="product-title">{product.name}</h1>
          <p className="product-text">{product.short}</p>
          <div className="rating-line">
            <span>⭐ {product.rating} reyting</span>
            <span>{formatPrice(product.reviews)} ta sharh</span>
            <span>{getDiscount(product)}% chegirma</span>
          </div>

          <div className="price-card">
            <strong>{formatPrice(product.price)} so'm</strong>
            <small>{formatPrice(product.oldPrice)} so'm</small>
            <span className="price-note">💳 12 oyga {formatPrice(Math.round(product.price / 12))} so'mdan</span>
          </div>

          <div className="benefit-grid">
            <div className="benefit-card">
              <strong>Tez yetkazish</strong>
              <span>{product.fast ? "Bugun yoki ertaga yetadi." : "1-2 ish kuni ichida."}</span>
            </div>
            <div className="benefit-card">
              <strong>Qaytarish</strong>
              <span>14 kun ichida qaytarish imkoniyati mavjud.</span>
            </div>
            <div className="benefit-card">
              <strong>To'lov</strong>
              <span>Naqd, karta yoki bo'lib to'lash usullari.</span>
            </div>
          </div>

          <div className="feature-list">
            {product.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <span className="feature-dot">✓</span>
                <div>{feature}</div>
              </div>
            ))}
          </div>

          <div className="detail-actions">
            {cartLine ? (
              <div className="qty-stepper wide" role="group" aria-label="Mahsulot soni">
                <button type="button" onClick={() => onChangeQty(product.id, -1)} aria-label="Kamaytirish">−</button>
                <span className="qty-value">{cartLine.qty}</span>
                <button type="button" onClick={() => onChangeQty(product.id, 1)} aria-label="Ko'paytirish">+</button>
              </div>
            ) : (
              <button className="primary-btn wide-btn" type="button" onClick={() => onAddToCart(product.id)}>
                Savatchaga qo'shish
              </button>
            )}
            <button className="ghost-btn wide-btn" type="button" onClick={() => onToggleFavorite(product.id)}>
              {isFavorite ? "Sevimlidan olib tashlash" : "Sevimlilarga qo'shish"}
            </button>
          </div>
        </article>
      </section>

      <section className="section-block">
        <div className="spec-grid">
          <article className="surface spec-card">
            <strong>Nega shu sahifa yaxshiroq?</strong>
            <p>Single product view endi alohida page bo'lib ochiladi, breadcrumb va related product bloklari bilan to'liq oqim beradi.</p>
          </article>
          <article className="surface spec-card">
            <strong>Mahsulot tavsifi</strong>
            <p>{product.short} Brend, kategoriya, stock va installment ma'lumotlari yuqorida bir joyga jamlandi.</p>
          </article>
          <article className="surface spec-card">
            <strong>Keyingi qadam</strong>
            <p>Mahsulotni savatga qo'shing yoki sevimlilar sahifasida saqlab keyinroq solishtiring.</p>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Shu kategoriyadan yana</h2>
            <p className="section-sub">Single page ichida related products ham ishlaydi.</p>
          </div>
          <button
            className="link-btn"
            type="button"
            onClick={() => navigate(`#category/${encodeURIComponent(product.cat)}`)}
          >
            {category.label} bo'limi
          </button>
        </div>
        <ProductGrid
          list={relatedProducts(product)}
          emptyTitle="O'xshash mahsulot topilmadi"
          emptyCopy="Boshqa kategoriyalarni ham ko'rib chiqing."
          {...productActions}
        />
      </section>
    </section>
  );
}
