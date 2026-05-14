import { categories } from "../data.js";
import { getProduct, themeVars, navigate } from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function FavoritesPage({
  cart,
  favorites,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty,
  onClearFavorites
}) {
  const list = favorites.map((id) => getProduct(id)).filter(Boolean);
  const cartCountValue = cart.reduce((sum, item) => sum + item.qty, 0);
  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <section className="surface listing-hero" style={themeVars("gozallik")}>
        <div>
          <div className="breadcrumbs">
            <button className="crumb-link" type="button" onClick={() => navigate("#home")}>Asosiy</button>
            <span>/</span>
            <span>Sevimlilar</span>
          </div>
          <h1 className="listing-title">❤️ Sevimlilar sahifasi</h1>
          <p className="listing-copy">Endi sevimlilar yon panel emas. Alohida page ochiladi va shu yerda saqlangan mahsulotlarni ko'rish, o'chirish yoki savatchaga qo'shish mumkin.</p>
        </div>
        <div className="listing-stats">
          <div className="listing-stat"><strong>{list.length}</strong><span>sevimli</span></div>
          <div className="listing-stat"><strong>{cartCountValue}</strong><span>savat</span></div>
          <div className="listing-stat"><strong>{categories.length - 1}</strong><span>kategoriya</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Saqlangan mahsulotlar</h2>
            <p className="section-sub">Bular keyinroq ko'rish yoki solishtirish uchun turadi.</p>
          </div>
          {list.length > 0 && (
            <button className="link-btn" type="button" onClick={onClearFavorites}>
              Tozalash
            </button>
          )}
        </div>
        {list.length > 0 ? (
          <ProductGrid list={list} emptyTitle="" emptyCopy="" {...productActions} />
        ) : (
          <EmptyState
            title="Sevimlilar hali bo'sh"
            copy="Mahsulot kartalaridagi yurak tugmasi orqali ro'yxatni to'ldirib boring."
            primaryAction="catalog"
            primaryLabel="Katalog"
            secondaryAction="sale"
            secondaryLabel="Aksiyalar"
          />
        )}
      </section>
    </section>
  );
}
