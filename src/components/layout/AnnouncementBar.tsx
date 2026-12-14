import { Gift, Sparkles, Truck } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/constants/store";

const messages = [
  { icon: Truck, text: `Free shipping on orders above ₹${FREE_SHIPPING_THRESHOLD}` },
  { icon: Sparkles, text: "Use FIRST20 for 20% off your first order" },
  { icon: Gift, text: "Gift wrap + handwritten note for just ₹29" },
];

export function AnnouncementBar() {
  const row = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy === 1}>
      {messages.map(({ icon: Icon, text }) => (
        <span key={text} className="flex items-center gap-2 px-8">
          <Icon className="h-3.5 w-3.5 text-brand-ring" aria-hidden />
          {text}
        </span>
      ))}
    </div>
  );

  return (
    <div className="group overflow-hidden bg-ink py-2 text-[13px] font-bold text-white" role="region" aria-label="Store offers">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(0)}
        {row(1)}
        {row(2)}
        {row(3)}
      </div>
    </div>
  );
}
