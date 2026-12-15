import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { getProductById } from "@/data/products";
import { inr } from "@/lib/money";
import { cn } from "@/lib/utils";

const tiles = [
  { id: 1, className: "left-[6%] top-[10%] h-56 w-44 sm:h-72 sm:w-56 [--tilt:-6deg]", delay: "" },
  { id: 6, className: "right-[6%] top-[4%] h-48 w-40 sm:h-60 sm:w-48 [--tilt:5deg]", delay: "[animation-delay:1.1s]" },
  { id: 17, className: "bottom-[6%] left-[34%] h-48 w-40 sm:h-60 sm:w-48 [--tilt:-2deg]", delay: "[animation-delay:2s]" },
];

/** Three tilted product "polaroids" with floating price stickers. */
export function HeroCollage() {
  return (
    <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-0" aria-label="Featured products">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface/60 sm:h-96 sm:w-96" aria-hidden />
      {tiles.map((tile, index) => {
        const product = getProductById(tile.id);
        if (!product) return null;
        return (
          <Link
            key={tile.id}
            to={`/product/${product.id}`}
            className={cn(
              "sticker group absolute animate-float rounded-xl bg-surface p-2 pb-3 shadow-lift transition-shadow hover:z-10",
              tile.className,
              tile.delay,
            )}
          >
            <div className="h-[calc(100%-36px)] overflow-hidden rounded-lg">
              <ImageWithSkeleton src={product.image} alt={product.name} priority={index === 0} />
            </div>
            <p className="mt-2 truncate px-1 text-[13px] font-extrabold text-ink">{product.name}</p>
            <span className="absolute -right-3 -top-3 rotate-12 rounded-full bg-sun-soft px-3 py-1.5 text-sm font-black text-ink shadow-card ring-2 ring-surface">
              {inr(product.price)}
            </span>
          </Link>
        );
      })}
      <span className="absolute bottom-[14%] right-[8%] hidden items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-[13px] font-extrabold text-ink shadow-card sm:flex">
        <Heart className="h-4 w-4 fill-brand text-brand" /> 1.2k wishlisted this week
      </span>
    </div>
  );
}
