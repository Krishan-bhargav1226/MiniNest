import { BrandMark } from "@/components/BrandLogo";

type Props = { number: string; name: string; expiry: string };

const network = (digits: string) => {
  if (/^4/.test(digits)) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^(60|65|81|82)/.test(digits)) return "RuPay";
  return "";
};

/** Live preview of the card being typed in. */
export function CardPreview({ number, name, expiry }: Props) {
  const digits = number.replace(/\s/g, "");
  const masked = (digits + "•".repeat(16 - digits.length)).replace(/(.{4})(?=.)/g, "$1 ");

  return (
    <div
      aria-hidden
      className="relative hidden aspect-[1.6] overflow-hidden rounded-xl bg-gradient-to-br from-brand via-lilac to-sky p-5 text-white shadow-lift md:block"
    >
      <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15" />
      <span className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-white/10" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="h-7 w-10 rounded-md bg-sun/90" />
          <span className="text-sm font-extrabold italic">{network(digits) || <BrandMark className="h-7 w-7" />}</span>
        </div>
        <p className="font-mono text-lg tracking-wider">{masked}</p>
        <div className="flex items-end justify-between gap-3 text-xs">
          <div className="min-w-0">
            <p className="opacity-70">Card holder</p>
            <p className="truncate text-sm font-extrabold uppercase">{name || "Your name"}</p>
          </div>
          <div className="text-right">
            <p className="opacity-70">Expires</p>
            <p className="text-sm font-extrabold">{expiry || "MM/YY"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
