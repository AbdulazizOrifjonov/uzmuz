import { categories, categoryThemes, products, classicSectionCategoryMap, classicCatalogData } from "./data.js";

export function formatPrice(value) {
  return Number(value).toLocaleString("ru-RU").replace(/,/g, " ");
}

export function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[ʻ`'']/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function getCategory(slug) {
  return categories.find((item) => item.slug === slug) || categories[0];
}

export function getTheme(slug) {
  return categoryThemes[slug] || categoryThemes.barcha;
}

export function themeVars(slug) {
  const palette = getTheme(slug);
  return { "--tone": palette.accent, "--tone-soft": palette.soft };
}

export function getProduct(id) {
  return products.find((item) => item.id === Number(id));
}

export function getDiscount(product) {
  if (!product || !product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

export function saleProducts() {
  return products.filter((item) => getDiscount(item) >= 18).sort((a, b) => getDiscount(b) - getDiscount(a));
}

export function newProducts() {
  return products.filter((item) => item.isNew).slice(0, 8);
}

export function featuredProducts() {
  return [...products].sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews)).slice(0, 8);
}

export function relatedProducts(product) {
  return products.filter((item) => item.cat === product.cat && item.id !== product.id).slice(0, 4);
}

export function filterProducts({ category = "barcha", query = "", saleOnly = false } = {}) {
  return products.filter((product) => {
    const categoryMatches = category === "barcha" ? true : product.cat === category;
    const saleMatches = saleOnly ? getDiscount(product) >= 18 : true;
    if (!categoryMatches || !saleMatches) return false;
    if (!query) return true;
    const haystack = normalize([
      product.name,
      product.brand,
      product.short,
      product.cat,
      getCategory(product.cat).label,
      product.features.join(" ")
    ].join(" "));
    return haystack.includes(normalize(query));
  }).sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
}

export function getSearchSuggestions(query) {
  const q = normalize(query.trim());
  if (q.length < 1) return { products: [], categories: [] };
  const matchedProducts = products.filter((product) => {
    const haystack = normalize([
      product.name,
      product.brand,
      product.short,
      getCategory(product.cat).label
    ].join(" "));
    return haystack.includes(q);
  }).slice(0, 5);
  const matchedCategories = categories.filter((category) => {
    if (category.slug === "barcha") return false;
    return normalize(`${category.label} ${category.tagline}`).includes(q);
  }).slice(0, 3);
  return { products: matchedProducts, categories: matchedCategories };
}

export function catalogHomeProducts() {
  const seen = new Set();
  return Object.keys(classicSectionCategoryMap)
    .flatMap((key) => products.filter((product) => product.cat === classicSectionCategoryMap[key]).slice(0, 2))
    .filter((product) => {
      if (seen.has(product.id)) return false;
      seen.add(product.id);
      return true;
    })
    .slice(0, 12);
}

export function getClassicSectionSlug(key) {
  return classicSectionCategoryMap[key] || "barcha";
}

export function getClassicSectionProducts(key) {
  const slug = getClassicSectionSlug(key);
  return slug === "barcha"
    ? products.slice(0, 12)
    : products.filter((product) => product.cat === slug).slice(0, 12);
}

export function parseHash() {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw || raw === "home") return { name: "home" };
  const parts = raw.split("/");
  const route = parts[0];
  const value = decodeURIComponent(parts.slice(1).join("/"));
  if (route === "catalog") return { name: "catalog" };
  if (route === "category") return { name: "category", slug: value || "barcha" };
  if (route === "search") return { name: "search", query: value || "" };
  if (route === "product") return { name: "product", id: Number(value) };
  if (route === "favorites") return { name: "favorites" };
  if (route === "cart") return { name: "cart" };
  if (route === "sale") return { name: "sale" };
  return { name: "home" };
}

export function navigate(hash) {
  const nextHash = hash || "#home";
  if (window.location.hash === nextHash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  window.location.hash = nextHash;
}
