import { Heart, Plus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { Rating } from "@/components/ui/Rating";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { inr, percentOff } from "@/lib/money";
import { badgeTone, collectionTile } from "@/lib/productUi";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

type Props = { product: Product; className?: string; priority?: boolean };

export function ProductCard({ product, className, priority }: Props) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const saved = isWishlisted(product.id);
  const off = percentOff(product.price, product.oldPrice);
  const lowStock = product.stock <= 10;
  const href = `/product/${product.id}`;

  const handleAdd = () => {
    const option = product.variant?.options[0];
    addToCart(product, 1, option);
    showToast(option ? `Added ${product.name} · ${option}` : `Added ${product.name} to bag`);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    showToast(added ? "Saved to wishlist" : "Removed from wishlist", added ? "success" : "info");
  };

  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col rounded-xl border border-line bg-surface p-2.5 shadow-card transition-all duration-base hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className={cn("relative aspect-square overflow-hidden rounded-lg", collectionTile[product.collection])}>
        <Link to={href} className="block h-full w-full" aria-label={product.name} tabIndex={-1}>
          <ImageWithSkeleton
            src={product.image}
            alt={product.name}
            priority={priority}
            wrapperClassName="bg-transparent"
            className="transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {product.badge ? (
            <Badge tone={badgeTone[product.badge]} className="shadow-sm">
              {product.badge}
            </Badge>
          ) : null}
          {off ? (
            <Badge tone="ink" className="shadow-sm">
              {off}% off
            </Badge>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={cn(
            "absolute right-2.5 top-2.5 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-surface/95 shadow-card transition-colors duration-base",
            saved ? "text-brand" : "text-ink-muted hover:text-brand",
          )}
        >
          <Heart className={cn("h-[18px] w-[18px]", saved && "fill-brand")} />
        </button>

        {lowStock ? (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-extrabold text-danger shadow-sm">
            Only {product.stock} left
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-faint">{product.category}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6em] font-sans text-[15px] font-extrabold leading-snug text-ink">
          <Link to={href} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} reviews={product.reviews} className="mt-1.5" />

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="leading-tight">
            <span className="text-lg font-extrabold text-ink">{inr(product.price)}</span>
            {product.oldPrice ? (
              <span className="ml-1.5 text-[13px] font-semibold text-ink-faint line-through">
                {inr(product.oldPrice)}
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="relative z-10 inline-flex h-10 cursor-pointer items-center gap-1 rounded-full bg-brand px-3.5 text-sm font-extrabold text-white shadow-brand transition-colors duration-base hover:bg-brand-dark"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
            <ShoppingBag className="h-4 w-4 sm:hidden" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4", className)}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} />
      ))}
    </div>
  );
}
