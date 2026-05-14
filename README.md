# Uzum Market Clone — React.js

Bu loyiha asl HTML+JS demoning to‘liq React.js versiyasidir. Vite bilan ishlaydi.

## O‘rnatish

```bash
cd uzum-react
npm install
```

## Ishga tushirish (dev server)

```bash
npm run dev
```

Brauzerda avtomatik ravishda `http://localhost:5504` ochiladi.

## Production build

```bash
npm run build
npm run preview
```

## Loyiha tuzilmasi

```
uzum-react/
├── package.json
├── vite.config.js
├── index.html                 — Vite entry
└── src/
    ├── main.jsx               — React root
    ├── App.jsx                — asosiy komponent, state, routing
    ├── styles.css             — barcha CSS (asl HTML dan o‘zgartirilmagan)
    ├── data.js                — kategoriya, mahsulot, classic catalog ma’lumotlari
    ├── utils.js               — helperlar (formatPrice, getCategory, navigate, va h.k.)
    ├── hooks.js               — custom hooks: useHashRoute, usePersistedState, useToast, useFlashTimer
    ├── components/
    │   ├── Header.jsx         — sayt sarlavhasi (logo, qidiruv, navbar)
    │   ├── NavStrip            — Header ichida joylashgan
    │   ├── MobileDock.jsx     — mobile pastki navigatsiya
    │   ├── Announcement.jsx
    │   ├── Footer.jsx
    │   ├── Toast.jsx
    │   ├── AuthModal.jsx     — Kirish / Ro‘yxatdan o‘tish modal
    │   ├── SearchSuggest.jsx — qidiruv dropdown tavsiyalari
    │   ├── ProductCard.jsx   — mahsulot kartasi (qty stepper bilan)
    │   ├── ProductGrid.jsx
    │   ├── EmptyState.jsx
    │   ├── CategoryRibbon.jsx
    │   └── CatalogPreview.jsx
    └── pages/
        ├── HomePage.jsx       — bosh sahifa
        ├── CatalogPage.jsx    — klassik katalog
        ├── ListingPage.jsx    — kategoriya / qidiruv / aksiya / catalog ro‘yxati
        ├── ProductPage.jsx    — single mahsulot
        ├── FavoritesPage.jsx
        └── CartPage.jsx
```

## Funksionallik

Asl HTML demodagi barcha funksiyalar 1-1 saqlangan:

- Hash-based routing (`#home`, `#catalog`, `#category/elektronika`, `#search/...`, `#product/1`, `#favorites`, `#cart`, `#sale`)
- Mahsulot kartochkasida “Savatga” tugmasi → `−` 1 `+` stepper
- Single product sahifasida ham xuddi shu stepper (wide variant)
- Sevimli/sevimli emas toggle
- localStorage da saqlash (cart, favorites, theme)
- Tun/kun rejimi (`<body data-theme="dark">`)
- Autocomplete qidiruv (mahsulot + kategoriya tavsiyalari)
- Mobile/desktop responsive layout (mobile’da: chap profil tugmasi, o‘ng tun-kun, pastida search)
- Flash sale countdown timer
- To‘liq Kirish/Ro‘yxatdan o‘tish modal (Escape, overlay-click, social tugmalar, validatsiya)
- Toast bildirishnomalari
- Pastki mobile dock (Asosiy / Katalog / Sevimli / Savat)

## Texnik tafsilotlar

- **React 18** + **Vite 5**
- Hech qanday qo‘shimcha router kutubxonasi (`react-router-dom`) ishlatilmagan — `window.location.hash` orqali boshqaruv
- State management: React `useState` + `useReducer` o‘rniga `usePersistedState` custom hook
- Hech qanday CSS-in-JS framework — asl `styles.css` to‘liq saqlangan
