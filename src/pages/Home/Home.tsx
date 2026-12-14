import { useState } from "react";
import {
  ArrowRight,
  BadgePercent,
  Cake,
  Copy,
  Gift,
  GraduationCap,
  HeartHandshake,
  Lamp,
  PartyPopper,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ProductGrid } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { COLLECTIONS, FREE_SHIPPING_THRESHOLD, GIFT_WRAP_FEE } from "@/constants/store";
import { useToast } from "@/context/ToastContext";
import { getProductById, getProductsByCollection, products } from "@/data/products";
import { inr } from "@/lib/money";
import { cn } from "@/lib/utils";
import { HeroCollage } from "./components/HeroCollage";

const perks = [
  { icon: Truck, title: "Free shipping", text: `On orders above ₹${FREE_SHIPPING_THRESHOLD}`, tone: "bg-sky-soft text-sky" },
  { icon: Gift, title: "Gift wrapping", text: `Wrap + handwritten note ₹${GIFT_WRAP_FEE}`, tone: "bg-brand-soft text-brand" },
  { icon: HeartHandshake, title: "Easy replacements", text: "Damaged or wrong item? We fix it", tone: "bg-mint-soft text-mint" },
  { icon: ShieldCheck, title: "Secure payments", text: "UPI, cards & cash on delivery", tone: "bg-lilac-soft text-lilac" },
];

const tabs = [
  { id: "best", label: "Bestsellers", pick: () => products.filter((p) => p.badge === "Bestseller" || p.rating >= 4.8) },
  { id: "new", label: "New in", pick: () => [...products].sort((a, b) => b.id - a.id) },
  { id: "budget", label: "Under ₹199", pick: () => products.filter((p) => p.price < 199) },
] as const;

const occasions = [
  { icon: Cake, label: "Birthday gifts", to: "/shop?search=gift", tone: "bg-brand-soft text-brand" },
  { icon: HeartHandshake, label: "For your bestie", to: "/shop?search=best friends", tone: "bg-peach-soft text-peach" },
  { icon: GraduationCap, label: "Back to school", to: "/shop?collection=stationery", tone: "bg-sky-soft text-sky" },
  { icon: PartyPopper, label: "Return gifts", to: "/shop?max=99", tone: "bg-sun-soft text-sun" },
  { icon: Lamp, label: "Desk glow-up", to: "/shop?category=Desk Essentials", tone: "bg-mint-soft text-mint" },
  { icon: Sparkles, label: "Hair day essentials", to: "/shop?category=Hair Accessories", tone: "bg-lilac-soft text-lilac" },
];

const reviews = [
  {
    name: "Ananya, Pune",
    product: "Pom-Pom Doll Keychain",
    text: "Ordered three for my friends and they arrived wrapped so cutely with a little note. Everyone's bag now has one!",
  },
  {
    name: "Riya, Delhi",
    product: "Pastel Highlighter & Tabs Kit",
    text: "My exam notes have never looked this good. The highlighters don't bleed and the colours are so soft.",
  },
  {
    name: "Kabir, Bengaluru",
    product: "Crochet Bunny Duo Charm",
    text: "Got the bunny duo for my sister and me. Handmade, super soft and it reached in 4 days. 10/10.",
  },
];

const haul = [1, 6, 17, 3, 18, 10].map((id) => getProductById(id)).filter((p) => p !== undefined);

export default function Home() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("best");
  const featured = tabs.find((t) => t.id === tab)!.pick().slice(0, 8);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`${code} copied – apply it in your bag`);
    } catch {
      showToast(`Use code ${code} at checkout`, "info");
    }
  };

  return (
    <div className="pb-6">
      {/* Hero */}
      <section className="container-app pt-6 sm:pt-8">
        <div className="dotted-bg relative grid overflow-hidden rounded-2xl bg-brand-soft lg:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:py-20 lg:pl-14">
            <Link
              to="/shop?category=Crochet Charms"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-[13px] font-extrabold text-ink shadow-card"
            >
              <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[11px] uppercase tracking-wide text-mint">New</span>
              Handmade crochet charms just dropped
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <h1 className="mt-6 text-[44px] font-semibold leading-[1.02] text-ink sm:text-6xl lg:text-[68px]">
              Little things,
              <br />
              <span className="relative inline-block text-brand">
                big smiles.
                <svg
                  viewBox="0 0 300 20"
                  className="absolute -bottom-2 left-0 h-3 w-full text-sun"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path d="M3 14c60-10 140-12 294-4" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
              Squishy keychains, dreamy hair accessories and stationery that makes you actually want to study.
              Handpicked, gift-ready and pocket-friendly.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/shop" size="lg">
                Shop the collection <ArrowRight className="h-5 w-5" />
              </Button>
              <Button to="/shop?max=199" variant="outline" size="lg">
                <Gift className="h-5 w-5" /> Gifts under ₹199
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold text-ink-muted">
              <span className="flex items-center gap-2">
                <span className="flex -space-x-2">
                  {["bg-peach-soft", "bg-lilac-soft", "bg-sky-soft"].map((tone, i) => (
                    <span key={tone} className={cn("grid h-8 w-8 place-items-center rounded-full border-2 border-surface text-[11px] font-black text-ink", tone)}>
                      {["A", "R", "K"][i]}
                    </span>
                  ))}
                </span>
                2,000+ happy shoppers
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-sun text-sun" /> 4.8 average rating
              </span>
            </div>
          </div>

          <HeroCollage />
        </div>
      </section>

      {/* Perks */}
      <section className="container-app mt-6" aria-label="Why shop with us">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text, tone }) => (
            <li key={title} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card">
              <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-md", tone)}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold text-ink">{title}</span>
                <span className="block text-[13px] leading-snug text-ink-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Collections */}
      <section className="container-app mt-16">
        <SectionHeader eyebrow="Find your thing" title="Shop by collection" linkTo="/shop" linkLabel="Browse everything" />
        <div className="grid gap-4 md:grid-cols-3">
          {COLLECTIONS.map((collection, index) => {
            const count = getProductsByCollection(collection.id).length;
            return (
              <Link
                key={collection.id}
                to={`/shop?collection=${collection.id}`}
                className={cn(
                  "group relative flex min-h-[240px] overflow-hidden rounded-2xl p-6 transition-shadow duration-base hover:shadow-lift sm:min-h-[300px]",
                  collection.tone.split(" ")[0],
                )}
              >
                <div className="relative z-10 flex max-w-[55%] flex-col">
                  <span className="text-[13px] font-extrabold text-ink-muted">{count} products</span>
                  <h3 className="mt-1 text-3xl font-semibold text-ink">{collection.name}</h3>
                  <p className="mt-2 text-sm leading-snug text-ink-muted">{collection.blurb}</p>
                  <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-sm font-extrabold text-ink shadow-card transition-colors group-hover:bg-ink group-hover:text-white">
                    Shop now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <div
                  className={cn(
                    "sticker absolute -right-4 bottom-6 h-44 w-36 overflow-hidden rounded-xl border-4 border-surface shadow-lift transition-transform duration-300 group-hover:rotate-0 sm:h-52 sm:w-44",
                    index % 2 ? "[--tilt:5deg]" : "[--tilt:-5deg]",
                  )}
                >
                  <ImageWithSkeleton src={collection.image} alt="" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-app mt-16">
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Handpicked for you</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">Most-loved right now</h2>
          </div>
          <div role="tablist" aria-label="Featured products" className="no-scrollbar flex gap-2 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors duration-base",
                  tab === t.id ? "bg-ink text-white" : "bg-surface text-ink-muted ring-1 ring-line hover:text-ink",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <ProductGrid products={featured} />
        <div className="mt-8 text-center">
          <Button to="/shop" variant="outline">
            View all products <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Occasions */}
      <section className="container-app mt-16">
        <SectionHeader
          eyebrow="Gift finder"
          title="Shopping for someone?"
          description="Pick the occasion – we'll show you the cutest picks for it."
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {occasions.map(({ icon: Icon, label, to, tone }) => (
            <li key={label}>
              <Link
                to={to}
                className="group flex h-full flex-col items-center gap-3 rounded-xl border border-line bg-surface p-5 text-center shadow-card transition-all duration-base hover:-translate-y-1 hover:shadow-lift"
              >
                <span className={cn("grid h-14 w-14 place-items-center rounded-lg transition-transform duration-300 group-hover:-rotate-6", tone)}>
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-sm font-extrabold text-ink">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Coupon banner */}
      <section className="container-app mt-16">
        <div className="relative grid gap-6 overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/30 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-lilac/30 blur-2xl" aria-hidden />
          <div className="relative">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-ring">First order treat</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              Get 20% off your first haul
            </h2>
            <p className="mt-3 max-w-md text-[15px] text-white/75">
              Valid on orders above ₹399, up to ₹150 off. Stack it with free shipping over {inr(FREE_SHIPPING_THRESHOLD)}.
            </p>
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <button
              type="button"
              onClick={() => copyCode("FIRST20")}
              className="group flex flex-1 cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-dashed border-white/40 px-5 py-4 text-left transition-colors hover:border-white"
              aria-label="Copy coupon code FIRST20"
            >
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-white/60">Code</span>
                <span className="font-display text-2xl font-semibold tracking-wide">FIRST20</span>
              </span>
              <Copy className="h-5 w-5 text-white/70 group-hover:text-white" />
            </button>
            <Button to="/shop" size="lg" className="lg:self-stretch">
              <BadgePercent className="h-5 w-5" /> Shop now
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-app mt-16">
        <SectionHeader eyebrow="Love notes" title="What our shoppers say" align="center" />
        <ul className="grid gap-4 md:grid-cols-3">
          {reviews.map((review, i) => (
            <li
              key={review.name}
              className={cn(
                "relative rounded-xl p-6",
                ["bg-peach-soft", "bg-lilac-soft", "bg-mint-soft"][i],
              )}
            >
              <Quote className="h-8 w-8 text-ink/15" aria-hidden />
              <div className="mt-2 flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} className="h-4 w-4 fill-sun text-sun" aria-hidden />
                ))}
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">“{review.text}”</p>
              <p className="mt-5 text-sm font-extrabold text-ink">{review.name}</p>
              <p className="text-[13px] text-ink-muted">Bought: {review.product}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Haul grid */}
      <section className="container-app mt-16">
        <SectionHeader
          eyebrow="#MiniNestHaul"
          title="Spotted in the wild"
          description="Tag us on Instagram for a chance to be featured."
          align="center"
        />
        <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
          {haul.map((product) => (
            <li key={product.id}>
              <Link
                to={`/product/${product.id}`}
                className="group relative block aspect-square overflow-hidden rounded-lg"
                aria-label={product.name}
              >
                <ImageWithSkeleton src={product.image} alt={product.name} className="transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-2 bottom-2 translate-y-2 rounded-full bg-surface/95 px-3 py-1 text-center text-xs font-extrabold text-ink opacity-0 transition-all duration-base group-hover:translate-y-0 group-hover:opacity-100">
                  {inr(product.price)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
