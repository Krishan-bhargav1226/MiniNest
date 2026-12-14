import { useState } from "react";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Rating } from "@/components/ui/Rating";
import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD } from "@/constants/store";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const sampleReviews = [
  { name: "Sneha M.", rating: 5, text: "Even cuter in person! Packaging was adorable too.", when: "2 weeks ago" },
  { name: "Aarav K.", rating: 5, text: "Bought it as a birthday gift and my friend loved it. Quick delivery.", when: "1 month ago" },
  { name: "Ishita P.", rating: 4, text: "Great quality for the price. Colour is slightly softer than the photo.", when: "1 month ago" },
];

const tabs = ["Details", "Specifications", "Shipping & returns", "Reviews"] as const;

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Details");
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    share: stars === 5 ? 78 : stars === 4 ? 16 : stars === 3 ? 4 : stars === 2 ? 1 : 1,
  }));

  return (
    <section id="reviews" className="mt-14 scroll-mt-40 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-8">
      <div role="tablist" aria-label="Product information" className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line pb-4">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`panel-${t}`}
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold transition-colors duration-base",
              tab === t ? "bg-brand-soft text-brand-dark" : "text-ink-muted hover:bg-ink/5 hover:text-ink",
            )}
          >
            {t === "Reviews" ? `Reviews (${product.reviews})` : t}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="pt-6 text-[15px] leading-relaxed text-ink-muted">
        {tab === "Details" ? (
          <div className="max-w-3xl space-y-4">
            <p>{product.description}</p>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-brand">
              {product.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/shop?search=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-page px-3 py-1 text-[13px] font-bold text-ink-muted hover:bg-brand-soft hover:text-brand-dark"
                >
                  #{tag.replace(/\s+/g, "")}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "Specifications" ? (
          <dl className="grid max-w-2xl divide-y divide-line overflow-hidden rounded-lg border border-line">
            {[{ label: "Category", value: product.category }, ...product.specs].map((spec) => (
              <div key={spec.label} className="grid grid-cols-[140px_1fr] gap-4 px-4 py-3 sm:grid-cols-[200px_1fr]">
                <dt className="font-extrabold text-ink">{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {tab === "Shipping & returns" ? (
          <ul className="max-w-3xl list-disc space-y-2 pl-5 marker:text-brand">
            <li>
              Standard delivery in {DELIVERY_OPTIONS.standard.eta} – free on orders above ₹{FREE_SHIPPING_THRESHOLD}, otherwise ₹
              {DELIVERY_OPTIONS.standard.fee}.
            </li>
            <li>
              Express delivery in {DELIVERY_OPTIONS.express.eta} for ₹{DELIVERY_OPTIONS.express.fee}.
            </li>
            <li>Received something damaged or wrong? We'll replace it – just share an unboxing photo or video.</li>
            <li>
              Read the full <Link to="/shipping-policy" className="font-bold text-brand underline-offset-4 hover:underline">shipping</Link> and{" "}
              <Link to="/return-policy" className="font-bold text-brand underline-offset-4 hover:underline">return policy</Link>.
            </li>
          </ul>
        ) : null}

        {tab === "Reviews" ? (
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <div className="rounded-xl bg-page p-5">
              <p className="font-display text-5xl font-semibold text-ink">{product.rating.toFixed(1)}</p>
              <Rating value={product.rating} size="md" className="mt-2" />
              <p className="mt-1 text-sm">Based on {product.reviews} reviews</p>
              <ul className="mt-4 space-y-2">
                {breakdown.map(({ stars, share }) => (
                  <li key={stars} className="flex items-center gap-2 text-[13px] font-bold">
                    <span className="flex w-8 items-center gap-0.5 text-ink">
                      {stars} <Star className="h-3 w-3 fill-sun text-sun" />
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
                      <span className="block h-full rounded-full bg-sun" style={{ width: `${share}%` }} />
                    </span>
                    <span className="w-9 text-right">{share}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="space-y-4">
              {sampleReviews.map((review) => (
                <li key={review.name} className="rounded-xl border border-line p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-extrabold text-ink">{review.name}</p>
                    <span className="text-[13px] text-ink-faint">{review.when}</span>
                  </div>
                  <Rating value={review.rating} className="mt-1" />
                  <p className="mt-2">{review.text}</p>
                  <p className="mt-2 text-[13px] font-bold text-success">Verified purchase</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
