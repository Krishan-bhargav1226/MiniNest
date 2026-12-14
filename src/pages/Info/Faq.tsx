import { useMemo, useState } from "react";
import { ChevronDown, MessageCircleHeart, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { COUPONS, DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD, GIFT_WRAP_FEE } from "@/constants/store";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Orders & delivery", "Payments & coupons", "Returns", "Products & care", "Gifting"] as const;
type Category = (typeof CATEGORIES)[number];

const FAQS: { category: Exclude<Category, "All">; q: string; a: string }[] = [
  {
    category: "Orders & delivery",
    q: "How long does delivery take?",
    a: `Standard delivery takes ${DELIVERY_OPTIONS.standard.eta} and express takes ${DELIVERY_OPTIONS.express.eta}. Check the exact date with the PIN code checker on any product page.`,
  },
  {
    category: "Orders & delivery",
    q: "Is shipping free?",
    a: `Yes – standard delivery is free on orders above ₹${FREE_SHIPPING_THRESHOLD}. Below that it's ₹${DELIVERY_OPTIONS.standard.fee}. Express delivery is ₹${DELIVERY_OPTIONS.express.fee}.`,
  },
  {
    category: "Orders & delivery",
    q: "How do I track my order?",
    a: "Sign in and open My orders. Each order shows a live timeline from packed to delivered, plus the expected delivery date.",
  },
  {
    category: "Orders & delivery",
    q: "Can I cancel my order?",
    a: "Yes, you can cancel from the order details page any time before it ships. Prepaid orders are refunded in 5–7 business days.",
  },
  {
    category: "Payments & coupons",
    q: "Which payment methods do you accept?",
    a: "UPI (Google Pay, PhonePe, Paytm), credit and debit cards (Visa, Mastercard, RuPay) and cash on delivery.",
  },
  {
    category: "Payments & coupons",
    q: "What coupons can I use right now?",
    a: COUPONS.map((c) => `${c.code}: ${c.label}`).join(". ") + ". Apply them in your bag – one coupon per order.",
  },
  {
    category: "Payments & coupons",
    q: "Is cash on delivery available everywhere?",
    a: "COD is available on most PIN codes. If it isn't available for your address, you'll see that at checkout.",
  },
  {
    category: "Returns",
    q: "What if my item arrives damaged?",
    a: "Share an unboxing photo or video within 7 days of delivery and we'll send a free replacement or a full refund.",
  },
  {
    category: "Returns",
    q: "Can I return something I don't like?",
    a: "Unused items in original packaging can be returned within 7 days. Personalised items and opened stickers or washi tapes can't be returned.",
  },
  {
    category: "Products & care",
    q: "Are the keychains sturdy enough for daily use?",
    a: "Yes! Our keychains use metal lobster clasps and reinforced stitching. Plush ones can be spot-cleaned with a damp cloth.",
  },
  {
    category: "Products & care",
    q: "Are crochet items handmade?",
    a: "They are handmade by independent makers, so each piece may differ slightly in shape or shade – that's what makes it yours.",
  },
  {
    category: "Products & care",
    q: "Will an item come back in stock?",
    a: "Most bestsellers restock within 2–3 weeks. Save it to your wishlist so it's easy to find when it's back.",
  },
  {
    category: "Gifting",
    q: "Do you offer gift wrapping?",
    a: `Yes – add gift wrap at checkout for ₹${GIFT_WRAP_FEE}. We include your note and never put prices inside the parcel.`,
  },
  {
    category: "Gifting",
    q: "Do you do return gifts or bulk orders?",
    a: "We do! From 25 pieces we offer special pricing and custom packaging. Reach out through the contact page.",
  },
];

export default function Faq() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(FAQS[0].q);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        (!q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Help centre"
        title="Frequently asked questions"
        description="Quick answers about delivery, payments, returns and gifting."
        crumbs={[{ label: "FAQ" }]}
        tone="sun"
      />

      <div className="container-app max-w-4xl py-10">
        <label className="relative block">
          <span className="sr-only">Search questions</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. refund, COD, gift wrap"
            className="field h-14 rounded-full pl-14 text-base"
          />
        </label>

        <div role="tablist" aria-label="FAQ categories" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                "min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 text-sm font-extrabold transition-colors",
                category === item ? "bg-ink text-white" : "bg-surface text-ink-muted ring-1 ring-line hover:text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        {visible.length ? (
          <ul className="mt-6 space-y-3">
            {visible.map((item, index) => {
              const expanded = open === item.q;
              const id = `faq-${index}`;
              return (
                <li key={item.q} className={cn("rounded-xl border bg-surface shadow-card transition-colors", expanded ? "border-brand-ring" : "border-line")}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`${id}-panel`}
                      id={`${id}-button`}
                      onClick={() => setOpen(expanded ? null : item.q)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-extrabold text-ink"
                    >
                      {item.q}
                      <ChevronDown
                        className={cn("h-5 w-5 shrink-0 text-ink-faint transition-transform duration-base", expanded && "rotate-180 text-brand")}
                      />
                    </button>
                  </h3>
                  {expanded ? (
                    <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} className="animate-fade-in px-5 pb-5">
                      <p className="text-[15px] leading-relaxed text-ink-muted">{item.a}</p>
                      <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink-faint">{item.category}</p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-6 rounded-xl border-2 border-dashed border-line-strong bg-surface p-10 text-center text-ink-muted">
            No questions match "{query}". Try another word or ask us directly.
          </p>
        )}

        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-brand-soft p-8 text-center sm:flex-row sm:text-left">
          <span className="sticker grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-surface text-brand shadow-clay [--tilt:-6deg]">
            <MessageCircleHeart className="h-7 w-7" />
          </span>
          <div className="flex-1">
            <p className="text-lg font-semibold text-ink">Still need help?</p>
            <p className="text-sm text-ink-muted">Our team replies within a few hours, Monday to Saturday.</p>
          </div>
          <Button to="/contact">Contact us</Button>
        </div>
      </div>
    </div>
  );
}
