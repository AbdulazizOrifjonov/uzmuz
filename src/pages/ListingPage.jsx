import { categories } from "../data.js";
import {
  filterProducts,
  saleProducts,
  getCategory,
  getDiscount,
  themeVars,
  navigate
} from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";
import CategoryRibbon from "../components/CategoryRibbon.jsx";
import CatalogPreview from "../components/CatalogPreview.jsx";

export default function ListingPage({
  route,
  cart,
  favorites,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty
}) {
  let title = "";
  let copy = "";
  let stats = [];
  let list = [];
  let activeSlug = "barcha";
  let toneSlug = "barcha";
  const cartCountValue = cart.reduce((sum, item) => sum + item.qty, 0);

  if (route.name === "catalog") {
    list = filterProducts();
    title = "🗂️ Katalog";
    copy = "Barcha kategoriya va barcha mahsulotlar bitta joyda. Bu navbardan alohida ochiladigan yangi katalog sahifasi.";
    stats = [
      { value: list.length, label: "mahsulot" },
      { value: categories.length - 1, label: "kategoriya" },
      { value: cartCountValue, label: "savat" }
    ];
  }

  if (route.name === "category") {
    const category = getCategory(route.slug);
    list = filterProducts({ category: route.slug });
    title = `${category.icon} ${category.label}`;
    copy = `${category.tagline}. Navbar ham, category chip'lar ham aktiv holatda ko'rsatiladi.`;
    stats = [
      { value: list.length, label: "mahsulot" },
      { value: favorites.length, label: "sevimli" },
      { value: cartCountValue, label: "savat" }
    ];
    activeSlug = category.slug;
    toneSlug = category.slug;
  }

  if (route.name === "search") {
    list = filterProducts({ query: route.query });
    title = `🔎 "${route.query}" bo'yicha natijalar`;
    copy = "Qidiruv mahsulot nomi, brend, kategoriya va tavsif bo'yicha ishlaydi. Dropdown ichidagi tavsiyalar ham shu logikaga ulangan.";
    stats = [
      { value: list.length, label: "natija" },
      { value: categories.length - 1, label: "kategoriya" },
      { value: cartCountValue, label: "savat" }
    ];
  }

  if (route.name === "sale") {
    list = saleProducts();
    title = "🔥 Hot aksiyalar";
    copy = "Chegirmasi kattaroq mahsulotlar bir listing sahifada jamlandi. Navbar orqali aktiv holda ochiladi.";
    stats = [
      { value: list.length, label: "aksiya" },
      { value: `${getDiscount(list[0])}%`, label: "eng katta chegirma" },
      { value: cartCountValue, label: "savat" }
    ];
    toneSlug = "sovga";
  }

  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <section className="surface listing-hero" style={themeVars(toneSlug)}>
        <div>
          <div className="breadcrumbs">
            <button className="crumb-link" type="button" onClick={() => navigate("#home")}>Asosiy</button>
            <span>/</span>
            <span>{title}</span>
          </div>
          <h1 className="listing-title">{title}</h1>
          <p className="listing-copy">{copy}</p>
          <div className="compact-ribbon">
            <CategoryRibbon activeSlug={activeSlug} />
          </div>
        </div>
        <div className="listing-stats">
          {stats.map((item, idx) => (
            <div key={idx} className="listing-stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {route.name === "catalog" && <CatalogPreview />}

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Natijalar</h2>
            <p className="section-sub">Mahsulot kartasiga bossangiz single page ochiladi, hover holatida cursor pointer ko'rinadi.</p>
          </div>
          <button className="link-btn" type="button" onClick={() => navigate("#home")}>
            Bosh sahifa
          </button>
        </div>
        <ProductGrid
          list={list}
          emptyTitle="Mos mahsulot topilmadi"
          emptyCopy="Qidiruv so'zini o'zgartiring yoki boshqa kategoriyani tanlang."
          {...productActions}
        />
      </section>
    </section>
  );
}
