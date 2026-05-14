import {
  getProduct,
  getCategory,
  themeVars,
  formatPrice,
  navigate,
  featuredProducts as _featuredProducts
} from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";
import EmptyState from "../components/EmptyState.jsx";

function recommendForCart(cart) {
  const ids = new Set(cart.map((item) => item.id));
  return _featuredProducts().filter((item) => !ids.has(item.id)).slice(0, 4);
}

export default function CartPage({
  cart,
  favorites,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty,
  onRemoveFromCart,
  onPlaceOrder
}) {
  const list = cart
    .map((item) => {
      const product = getProduct(item.id);
      return product ? { ...product, qty: item.qty } : null;
    })
    .filter(Boolean);

  const subtotal = list.reduce((sum, product) => sum + product.price * product.qty, 0);
  const oldTotal = list.reduce((sum, product) => sum + product.oldPrice * product.qty, 0);
  const discount = Math.max(oldTotal - subtotal, 0);
  const cartCountValue = cart.reduce((sum, item) => sum + item.qty, 0);

  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <section className="surface listing-hero" style={themeVars("uy")}>
        <div>
          <div className="breadcrumbs">
            <button className="crumb-link" type="button" onClick={() => navigate("#home")}>Asosiy</button>
            <span>/</span>
            <span>Savatcha</span>
          </div>
          <h1 className="listing-title">🛒 Savatcha sahifasi</h1>
          <p className="listing-copy">Savatcha ham alohida page ko'rinishida ishlaydi. Bu yerda miqdorni boshqarish, mahsulotni o'chirish va buyurtmani yakunlash mumkin.</p>
        </div>
        <div className="listing-stats">
          <div className="listing-stat"><strong>{cartCountValue}</strong><span>mahsulot</span></div>
          <div className="listing-stat"><strong>{formatPrice(subtotal)}</strong><span>oraliq summa</span></div>
          <div className="listing-stat"><strong>{formatPrice(discount)}</strong><span>tejash</span></div>
        </div>
      </section>

      <section className="cart-layout">
        {list.length > 0 ? (
          <>
            <div className="surface cart-list">
              {list.map((product) => (
                <article key={product.id} className="cart-item">
                  <div className="cart-thumb" style={themeVars(product.cat)}>{product.emoji}</div>
                  <div>
                    <div className="cart-top">
                      <div>
                        <div className="cart-cat">{getCategory(product.cat).label}</div>
                        <h3 className="cart-name">{product.name}</h3>
                      </div>
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => onRemoveFromCart(product.id)}
                        aria-label="O'chirish"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="cart-copy">{product.short}</p>
                    <div className="cart-meta">
                      <span className="meta-pill">💳 {formatPrice(Math.round(product.price / 12))} so'm / oy</span>
                      <span className="meta-pill">
                        {product.fast ? "🚚 Bugun yetkaziladi" : "📦 1-2 kun ichida"}
                      </span>
                    </div>
                    <div className="cart-bottom">
                      <div className="stepper">
                        <button type="button" onClick={() => onChangeQty(product.id, -1)}>−</button>
                        <span>{product.qty}</span>
                        <button type="button" onClick={() => onChangeQty(product.id, 1)}>+</button>
                      </div>
                      <div className="cart-price">
                        <strong>{formatPrice(product.price * product.qty)} so'm</strong>
                        <small>{formatPrice(product.oldPrice * product.qty)} so'm</small>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="surface summary-card">
              <h3>Buyurtma xulosasi</h3>
              <p>Yakuniy summa, chegirma va yetkazish holati shu yerda ko'rinadi.</p>
              <div className="summary-list">
                <div className="summary-row"><span>Mahsulotlar</span><span>{formatPrice(subtotal)} so'm</span></div>
                <div className="summary-row"><span>Chegirma</span><span>-{formatPrice(discount)} so'm</span></div>
                <div className="summary-row"><span>Yetkazib berish</span><span>Bepul</span></div>
                <div className="summary-row total"><span>Jami</span><span>{formatPrice(subtotal)} so'm</span></div>
              </div>
              <div className="summary-note">
                250 000 so'mdan yuqori buyurtmalarda yetkazib berish bepul saqlanadi.
              </div>
              <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
                <button className="primary-btn" type="button" onClick={onPlaceOrder}>
                  Buyurtmani yakunlash
                </button>
                <button className="ghost-btn" type="button" onClick={() => navigate("#favorites")}>
                  Sevimlilarni ko'rish
                </button>
              </div>
            </aside>
          </>
        ) : (
          <div style={{ gridColumn: "1/-1" }}>
            <EmptyState
              title="Savatcha bo'sh"
              copy="Mahsulot kartalaridagi 'Savatga' tugmasi orqali savatcha sahifasini to'ldirib boring."
              primaryAction="catalog"
              primaryLabel="Katalog"
              secondaryAction="sale"
              secondaryLabel="Aksiyalar"
            />
          </div>
        )}
      </section>

      {list.length > 0 && (
        <section className="section-block">
          <div className="section-head">
            <div>
              <h2 className="section-title">Yana yoqishi mumkin</h2>
              <p className="section-sub">Savatchaga mos qo'shimcha tanlovlar.</p>
            </div>
            <button className="link-btn" type="button" onClick={() => navigate("#catalog")}>
              Davom etish
            </button>
          </div>
          <ProductGrid
            list={recommendForCart(cart)}
            emptyTitle="Qo'shimcha tavsiya topilmadi"
            emptyCopy="Boshqa kategoriyalarni tekshirib ko'ring."
            {...productActions}
          />
        </section>
      )}
    </section>
  );
}
