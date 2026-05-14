import ProductCard from "./ProductCard.jsx";
import EmptyState from "./EmptyState.jsx";

export default function ProductGrid({
  list,
  emptyTitle,
  emptyCopy,
  cart,
  favorites,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onChangeQty
}) {
  if (!list.length) {
    return (
      <EmptyState
        title={emptyTitle}
        copy={emptyCopy}
        primaryAction="catalog"
        primaryLabel="Katalog"
        secondaryAction="sale"
        secondaryLabel="Aksiyalar"
      />
    );
  }
  return (
    <div className="products-grid">
      {list.map((product) => {
        const line = cart.find((item) => item.id === product.id);
        return (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            cartLine={line}
            onOpenProduct={onOpenProduct}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onChangeQty={onChangeQty}
          />
        );
      })}
    </div>
  );
}
