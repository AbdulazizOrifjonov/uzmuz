import { products, categories } from "../data.js";
import { saleProducts, newProducts, catalogHomeProducts, navigate } from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";
import CategoryRibbon from "../components/CategoryRibbon.jsx";
import CatalogPreview from "../components/CatalogPreview.jsx";

export default function HomePage({ flashTimer, cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty }) {
  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <section className="hero-grid">
        <article className="hero-main">
          <span className="hero-badge">⚡ To'liq interaktiv demo</span>
          <h1 className="display-title">Katalog, qidiruv dropdown va single page birga ishlaydigan chiroyli market oqimi.</h1>
          <p className="hero-copy">Header silliqlandi, qidiruv uzunroq qilindi, Katalog nav item qo'shildi, mahsulot hover holatida pointer ko'rinadi va tun-kun rejimi bilan birga stil umumiy yo'nalishda davom etadi.</p>
          <div className="hero-actions">
            <button className="primary-btn" type="button" onClick={() => navigate("#catalog")}>
              Katalogni ochish
            </button>
            <button className="ghost-btn light" type="button" onClick={() => navigate("#sale")}>
              Hot aksiyalar
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{products.length}+</strong>
              <span>Kategoriyalarga ajratilgan mahsulotlar</span>
            </div>
            <div className="hero-stat">
              <strong>{categories.length - 1}</strong>
              <span>To'liq ishlaydigan bo'limlar</span>
            </div>
            <div className="hero-stat">
              <strong>360px</strong>
              <span>Mobil grid 2 ustunda qoladi</span>
            </div>
          </div>
          <div className="hero-object">📦</div>
          <div className="hero-orbit"></div>
          <div className="hero-orbit-two"></div>
        </article>
        <div className="hero-side">
          <button className="spot-card one" type="button" onClick={() => navigate("#category/gozallik")}>
            <strong>Go'zallik va self-care</strong>
            <p>Care, skincare va premium gadget'lar uchun alohida kategoriya tayyor.</p>
            <span>💄</span>
          </button>
          <button className="spot-card two" type="button" onClick={() => navigate("#category/sport")}>
            <strong>Sport va active lifestyle</strong>
            <p>Yugurish, gym va outdoor uchun filterlangan mahsulotlar sahifasi ishlaydi.</p>
            <span>⚽</span>
          </button>
        </div>
      </section>

      <section className="stat-row">
        <article className="surface info-chip">
          <div className="info-icon">🗂️</div>
          <div>
            <strong>Yangi katalog sahifasi</strong>
            <p>Navbar ichidagi yangi katalog tugmasi barcha kategoriya va mahsulotlarni alohida listing sahifada ochadi.</p>
          </div>
        </article>
        <article className="surface info-chip">
          <div className="info-icon">🔎</div>
          <div>
            <strong>Autocomplete qidiruv</strong>
            <p>Yozayotgan paytda o'xshash mahsulotlar va mos kategoriyalar dropdown ichida chiqadi.</p>
          </div>
        </article>
        <article className="surface info-chip">
          <div className="info-icon">🌗</div>
          <div>
            <strong>Tun va kun rejimi</strong>
            <p>Header'dagi oy-quyosh tugmasi bilan tema almashadi va local storage'da saqlanadi.</p>
          </div>
        </article>
      </section>

      <CatalogPreview />

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Barcha kategoriyalar</h2>
            <p className="section-sub">Har bir bo'limga bosilganda shu kategoriyaga tegishli mahsulotlar alohida listing sahifasida chiqadi.</p>
          </div>
        </div>
        <CategoryRibbon activeSlug="barcha" />
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Flash sale</h2>
            <p className="section-sub">Eng katta chegirmadagi mahsulotlar. Countdown real vaqt rejimida ishlaydi.</p>
          </div>
          <div className="timer-cluster">
            <div className="timer-box">{flashTimer.hours}</div>
            <div className="timer-sep">:</div>
            <div className="timer-box">{flashTimer.minutes}</div>
            <div className="timer-sep">:</div>
            <div className="timer-box">{flashTimer.seconds}</div>
          </div>
        </div>
        <ProductGrid
          list={saleProducts().slice(0, 8)}
          emptyTitle="Aksiyadagi mahsulot topilmadi"
          emptyCopy="Boshqa bo'limlarni tekshirib ko'ring."
          {...productActions}
        />
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Yangi qo'shilganlar</h2>
            <p className="section-sub">Yangi badge bilan belgilangan mahsulotlar home page ichida alohida blokda ko'rsatiladi.</p>
          </div>
          <button className="link-btn" type="button" onClick={() => navigate("#catalog")}>
            Katalogga o'tish
          </button>
        </div>
        <ProductGrid
          list={newProducts()}
          emptyTitle="Yangi mahsulot topilmadi"
          emptyCopy="Tez orada yangi mahsulotlar qo'shiladi."
          {...productActions}
        />
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Katalogdan aniq tanlovlar</h2>
            <p className="section-sub">Katalogdagi smartfon va kiyim bo'limlaridan eng kerakli mahsulotlar.</p>
          </div>
          <button className="link-btn" type="button" onClick={() => navigate("#catalog")}>
            Katalogni ochish
          </button>
        </div>
        <ProductGrid
          list={catalogHomeProducts()}
          emptyTitle="Katalog mahsulotlari topilmadi"
          emptyCopy="Bo'limlardan mahsulotlar qo'shilmoqda."
          {...productActions}
        />
      </section>
    </section>
  );
}
