import { useState, type FormEvent } from "react";
import { MapPin, Truck } from "lucide-react";
import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD } from "@/constants/store";
import { inr } from "@/lib/money";

const addBusinessDays = (days: number) => {
  const date = new Date();
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0) added += 1;
  }
  return date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
};

/** PIN code check that shows estimated delivery dates for both speeds. */
export function DeliveryCheck({ price }: { price: number }) {
  const [pin, setPin] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[1-9]\d{5}$/.test(pin)) {
      setError("Enter a valid 6-digit PIN code");
      setChecked(null);
      return;
    }
    setError("");
    setChecked(pin);
  };

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-4">
      <form onSubmit={submit} className="flex items-center gap-2">
        <MapPin className="h-5 w-5 shrink-0 text-brand" aria-hidden />
        <label htmlFor="pincode" className="sr-only">
          Delivery PIN code
        </label>
        <input
          id="pincode"
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter PIN code for delivery date"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] font-bold text-ink outline-none placeholder:font-medium placeholder:text-ink-faint"
        />
        <button type="submit" className="cursor-pointer rounded-full px-3 py-2 text-sm font-extrabold text-brand hover:bg-brand-soft">
          Check
        </button>
      </form>
      {error ? <p className="mt-2 text-[13px] font-semibold text-danger">{error}</p> : null}
      {checked ? (
        <ul className="mt-3 space-y-2 border-t border-line pt-3 text-sm">
          <li className="flex items-start gap-2 text-ink">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
            <span>
              <strong>Standard:</strong> by {addBusinessDays(DELIVERY_OPTIONS.standard.days)} ·{" "}
              {price >= FREE_SHIPPING_THRESHOLD ? (
                <span className="font-bold text-success">Free</span>
              ) : (
                `${inr(DELIVERY_OPTIONS.standard.fee)} (free above ${inr(FREE_SHIPPING_THRESHOLD)})`
              )}
            </span>
          </li>
          <li className="flex items-start gap-2 text-ink">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
            <span>
              <strong>Express:</strong> by {addBusinessDays(DELIVERY_OPTIONS.express.days)} · {inr(DELIVERY_OPTIONS.express.fee)}
            </span>
          </li>
          <li className="text-[13px] text-ink-faint">Cash on delivery available for {checked}</li>
        </ul>
      ) : null}
    </div>
  );
}
