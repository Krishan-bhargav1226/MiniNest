import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Check,
  Gift,
  Heart,
  PackageCheck,
  SearchX,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ProductGrid } from "@/components/product/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { Rating } from "@/components/ui/Rating";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GIFT_WRAP_FEE } from "@/constants/store";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById, getRelatedProducts } from "@/data/products";
import { inr, percentOff } from "@/lib/money";
import { toCartLine } from "@/lib/pricing";
import { badgeTone, collectionTile } from "@/lib/productUi";
import { cn } from "@/lib/utils";
import { DeliveryCheck } from "./components/DeliveryCheck";
import { ProductTabs } from "./components/ProductTabs";

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);
  const navigate = useNavigate();
  const { addToCart, quantityOf } = useCart();
  const { isWishlisted, toggleWishlist, markViewed, recentIds } = useWishlist();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [option, setOption] = useState<string | undefined>(product?.variant?.options[0]);
  const [shownId, setShownId] = useState(product?.id);

  if (product && product.id !== shownId) {
    setShownId(product.id);
    setQuantity(1);
    setOption(product.variant?.options[0]);
  }

  useEffect(() => {
    if (!product) return;
    markViewed(product.id);
    document.title = `${product.name} – MiniNest`;
    return () => {
      document.title = "MiniNest – Little Joys Store";
    };
  }, [product, markViewed]);

  if (!product) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={SearchX}
          title="We couldn't find that product"
          description="It may have sold out or the link is incorrect."
          action={<Button to="/shop">Browse the shop</Button>}
        />
      </div>
    );
  }

  const off = percentOff(product.price, product.oldPrice);
  const saved = isWishlisted(product.id);
  const inBag = quantityOf(product.id);
  const maxQty = Math.max(1, Math.min(10, product.stock - inBag));
  const related = getRelatedProducts(product);
  const recent = recentIds
    .filter((rid) => rid !== product.id)
    .map((rid) => getProductById(rid))
    .filter((p) => p !== undefined)
    .slice(0, 4);

  const add = () => {
    addToCart(product, quantity, option);
    showToast(`${quantity} × ${product.name}${option ? ` (${option})` : ""} added to bag`);
  };

  const buyNow = () => {
    navigate("/checkout", { state: { buyNow: toCartLine(product, quantity, option) } });
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else {
        await navigator.clipboard.writeText(url);
        showToast("Link copied – send it to your bestie!");
      }
    } catch {
      /* share sheet dismissed */
    }
  };

  return (
    <div className="pb-24 md:pb-0">
      <div className="container-app pt-6">
        <nav aria-label="Breadcrumb" className="text-[13px] font-bold text-ink-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link to={`/shop?collection=${product.collection}`} className="capitalize hover:text-ink">
                {product.collection}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="line-clamp-1 text-ink" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <section className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <div className={cn("dotted-bg relative overflow-hidden rounded-2xl p-3 sm:p-5", collectionTile[product.collection])}>
              <div className="aspect-square overflow-hidden rounded-xl shadow-card">
                <ImageWithSkeleton src={product.image} alt={product.name} priority />
              </div>
              <div className="absolute left-6 top-6 flex flex-col items-start gap-2 sm:left-8 sm:top-8">
                {product.badge ? <Badge tone={badgeTone[product.badge]}>{product.badge}</Badge> : null}
                {off ? <Badge tone="ink">{off}% off</Badge> : null}
              </div>
              <div className="absolute right-6 top-6 flex flex-col gap-2 sm:right-8 sm:top-8">
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(product);
                    showToast(added ? "Saved to wishlist" : "Removed from wishlist", added ? "success" : "info");
                  }}
                  aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                  aria-pressed={saved}
                  className={cn(
                    "grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface shadow-card transition-colors",
                    saved ? "text-brand" : "text-ink-muted hover:text-brand",
                  )}
                >
                  <Heart className={cn("h-5 w-5", saved && "fill-brand")} />
                </button>
                <button
                  type="button"
                  onClick={share}
                  aria-label="Share product"
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface text-ink-muted shadow-card hover:text-ink"
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-ink sm:text-[40px]">{product.name}</h1>
            <a href="#reviews" className="mt-3 inline-block">
              <Rating value={product.rating} reviews={product.reviews} size="md" />
            </a>

            <div className="mt-5 flex flex-wrap items-end gap-3">
              <span className="font-display text-4xl font-semibold text-ink">{inr(product.price)}</span>
              {product.oldPrice ? (
                <>
                  <span className="pb-1 text-lg font-bold text-ink-faint line-through">{inr(product.oldPrice)}</span>
                  <Badge tone="mint" className="mb-1.5">
                    You save {inr(product.oldPrice - product.price)}
                  </Badge>
                </>
              ) : null}
            </div>
            <p className="mt-1 text-[13px] text-ink-faint">Inclusive of all taxes</p>

            <p className="mt-5 text-[15px] leading-relaxed text-ink-muted">{product.description}</p>

            {product.variant ? (
              <fieldset className="mt-6">
                <legend className="text-sm font-extrabold text-ink">
                  {product.variant.label}: <span className="font-bold text-ink-muted">{option}</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.variant.options.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={option === value}
                      onClick={() => setOption(value)}
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 text-sm font-extrabold transition-colors duration-base",
                        option === value
                          ? "border-brand bg-brand-soft text-brand-dark"
                          : "border-line-strong bg-surface text-ink-muted hover:border-ink/30 hover:text-ink",
                      )}
                    >
                      {option === value ? <Check className="h-4 w-4" strokeWidth={3} /> : null}
                      {value}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <QtyStepper value={quantity} onChange={setQuantity} max={maxQty} />
              {product.stock <= 10 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-danger">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-danger" /> Only {product.stock} left – grab it soon
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-success">
                  <span className="h-2 w-2 rounded-full bg-success" /> In stock, ready to ship
                </span>
              )}
            </div>
            {inBag ? <p className="mt-2 text-[13px] font-bold text-ink-muted">{inBag} already in your bag</p> : null}

            <div className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2">
              <Button size="lg" onClick={add}>
                <ShoppingBag className="h-5 w-5" /> Add to bag
              </Button>
              <Button size="lg" variant="dark" onClick={buyNow}>
                <Zap className="h-5 w-5" /> Buy now
              </Button>
            </div>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {product.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-bold text-ink">
                  <BadgeCheck className="h-[18px] w-[18px] shrink-0 text-mint" /> {point}
                </li>
              ))}
            </ul>

            <DeliveryCheck price={product.price} />

            <ul className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: Gift, text: `Gift wrap ₹${GIFT_WRAP_FEE}` },
                { icon: PackageCheck, text: "Packed with care" },
                { icon: ShieldCheck, text: "Secure checkout" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="rounded-lg bg-surface p-3 ring-1 ring-line">
                  <Icon className="mx-auto h-5 w-5 text-brand" />
                  <span className="mt-1.5 block text-xs font-extrabold leading-tight text-ink-muted">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ProductTabs product={product} />

        {related.length ? (
          <section className="mt-16">
            <SectionHeader eyebrow="Pairs well with" title="You may also like" linkTo={`/shop?collection=${product.collection}`} />
            <ProductGrid products={related} />
          </section>
        ) : null}

        {recent.length ? (
          <section className="mt-16">
            <SectionHeader eyebrow="Pick up where you left off" title="Recently viewed" />
            <ProductGrid products={recent} />
          </section>
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-[88px] z-30 px-3 sm:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2 rounded-2xl bg-surface p-2 shadow-lift ring-1 ring-line">
          <div className="min-w-0 flex-1 pl-2">
            <p className="truncate text-[13px] font-bold text-ink-muted">{option ?? product.name}</p>
            <p className="font-extrabold text-ink">{inr(product.price * quantity)}</p>
          </div>
          <Button size="md" variant="dark" onClick={buyNow} aria-label="Buy now">
            <Zap className="h-4 w-4" />
          </Button>
          <Button size="md" onClick={add}>
            <ShoppingBag className="h-4 w-4" /> Add
          </Button>
        </div>
      </div>
    </div>
  );
}
