import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Rating } from "@/components/ui/Rating";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { inr, percentOff } from "@/lib/money";
import { collectionTile } from "@/lib/productUi";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const moveToBag = (product: Product) => {
    addToCart(product, 1, product.variant?.options[0]);
    removeFromWishlist(product.id);
    showToast(`${product.name} moved to bag`);
  };

  const moveAll = () => {
    items.forEach((product) => {
      addToCart(product, 1, product.variant?.options[0]);
      removeFromWishlist(product.id);
    });
    showToast(`${items.length} item${items.length === 1 ? "" : "s"} moved to bag`);
  };

  return (
    <div>
      <PageHeader
        title="Wishlist"
        eyebrow="Saved with love"
        description={items.length ? `${items.length} little thing${items.length === 1 ? "" : "s"} you've been eyeing` : undefined}
        crumbs={[{ label: "Wishlist" }]}
        actions={
          items.length ? (
            <Button onClick={moveAll}>
              <ShoppingBag className="h-4 w-4" /> Move all to bag
            </Button>
          ) : undefined
        }
      />

      <div className="container-app py-8">
        {items.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {items.map((product) => {
              const off = percentOff(product.price, product.oldPrice);
              return (
                <li key={product.id} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                  <Link
                    to={`/product/${product.id}`}
                    className={cn("relative block aspect-square overflow-hidden p-2", collectionTile[product.collection])}
                  >
                    <div className="h-full overflow-hidden rounded-lg">
                      <ImageWithSkeleton src={product.image} alt={product.name} />
                    </div>
                    {off ? (
                      <Badge tone="ink" className="absolute left-4 top-4">
                        {off}% off
                      </Badge>
                    ) : null}
                  </Link>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-ink-faint">{product.category}</p>
                    <Link to={`/product/${product.id}`} className="mt-0.5 line-clamp-2 font-extrabold leading-snug text-ink hover:text-brand">
                      {product.name}
                    </Link>
                    <Rating value={product.rating} reviews={product.reviews} className="mt-1.5" />
                    <p className="mt-2 flex items-baseline gap-2">
                      <span className="font-extrabold text-ink">{inr(product.price)}</span>
                      {product.oldPrice ? <span className="text-xs text-ink-faint line-through">{inr(product.oldPrice)}</span> : null}
                    </p>
                    <div className="mt-auto flex gap-2 pt-3">
                      <Button size="sm" className="flex-1 px-2" onClick={() => moveToBag(product)} disabled={product.stock === 0}>
                        <ShoppingBag className="h-4 w-4" /> <span className="hidden sm:inline">Move to bag</span>
                        <span className="sm:hidden">Add</span>
                      </Button>
                      <button
                        type="button"
                        onClick={() => {
                          removeFromWishlist(product.id);
                          showToast("Removed from wishlist", "info");
                        }}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="grid h-[38px] w-[44px] shrink-0 cursor-pointer place-items-center rounded-full text-danger hover:bg-danger/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState
            icon={Heart}
            title="No favourites yet"
            description="Tap the heart on anything you love and it'll wait for you here."
            action={<Button to="/shop">Find something cute</Button>}
          />
        )}
      </div>
    </div>
  );
}
