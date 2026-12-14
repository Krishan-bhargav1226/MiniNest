import { ArrowRight, Gift, HandHeart, Leaf, Sparkles, Store } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { APP_NAME, COLLECTIONS } from "@/constants/store";
import { cn } from "@/lib/utils";

const stats = [
  { value: "25k+", label: "Happy shoppers" },
  { value: "600+", label: "Cute products" },
  { value: "4.8", label: "Average rating" },
  { value: "40+", label: "Small makers" },
];

const values = [
  {
    icon: Sparkles,
    title: "Handpicked cuteness",
    text: "Every keychain, clip and pen is chosen by our team. If it doesn't make us smile, it doesn't make the shelf.",
    tone: "bg-brand-soft text-brand",
  },
  {
    icon: Gift,
    title: "Gift-ready always",
    text: "Pastel boxes, tissue paper and optional handwritten notes. Unboxing should feel like a tiny celebration.",
    tone: "bg-peach-soft text-peach",
  },
  {
    icon: HandHeart,
    title: "Supporting small makers",
    text: "Our crochet charms and handmade pieces come from independent artists across India.",
    tone: "bg-lilac-soft text-lilac",
  },
  {
    icon: Leaf,
    title: "Kind prices, less waste",
    text: "Pocket-money friendly prices and recyclable packaging, because little joys shouldn't cost the earth.",
    tone: "bg-mint-soft text-mint",
  },
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow={`About ${APP_NAME}`}
        title="Tiny things that make everyday days happier"
        description="We started with a single plush keychain and a big belief: the smallest things – a cute pen, a charm on your bag – can brighten your whole day."
        crumbs={[{ label: "About us" }]}
        tone="peach"
      />

      <div className="container-app space-y-16 py-10">
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative">
            <div className="sticker overflow-hidden rounded-2xl border-4 border-white shadow-lift [--tilt:-2deg]">
              <div className="aspect-[4/3]">
                <ImageWithSkeleton src={COLLECTIONS[2].image} alt="Pastel stationery on a desk" />
              </div>
            </div>
            <div className="sticker absolute -bottom-6 -right-2 hidden h-36 w-32 overflow-hidden rounded-xl border-4 border-white shadow-lift [--tilt:6deg] sm:block">
              <ImageWithSkeleton src={COLLECTIONS[0].image} alt="" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">From a hostel room to your doorstep</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              {APP_NAME} began in 2022 when two friends couldn't find cute, affordable stationery and accessories in one place.
              So we built the shop we wished existed – a cosy nest of keychains, hair clips, pouches, notebooks and pens that
              feel personal and make perfect gifts.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              Today we pack thousands of orders a month for students, desk-setup lovers and gift-givers all over India, and we
              still check every single parcel by hand.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <li key={stat.label} className="rounded-xl bg-surface p-4 text-center shadow-card ring-1 ring-line">
                  <p className="font-display text-2xl font-semibold text-brand">{stat.value}</p>
                  <p className="mt-0.5 text-xs font-bold text-ink-muted">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="What we believe" title="Made with heart, packed with care" align="center" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text, tone }) => (
              <li key={title} className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className={cn("grid h-12 w-12 place-items-center rounded-lg", tone)}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeader eyebrow="Explore" title="Our three little worlds" />
          <ul className="grid gap-4 md:grid-cols-3">
            {COLLECTIONS.map((collection) => (
              <li key={collection.id}>
                <Link
                  to={`/shop?collection=${collection.id}`}
                  className={cn("group block overflow-hidden rounded-2xl p-3 transition-transform hover:-translate-y-1", collection.tone)}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <ImageWithSkeleton
                      src={collection.image}
                      alt={collection.name}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                    <div>
                      <p className="font-display text-xl font-semibold text-ink">{collection.name}</p>
                      <p className="text-sm text-ink-muted">{collection.blurb}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-ink shadow-card">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="dotted-bg flex flex-col items-center rounded-2xl bg-ink px-6 py-12 text-center text-white">
          <Store className="h-10 w-10 text-sun" />
          <h2 className="mt-4 text-3xl font-semibold">Come find your next little joy</h2>
          <p className="mt-2 max-w-md text-white/70">New drops every week. Free delivery on orders above ₹499.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button to="/shop" size="lg">
              Start shopping
            </Button>
            <Button to="/contact" size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10">
              Say hello
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
