import { Link } from "react-router-dom";
import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD, GIFT_WRAP_FEE } from "@/constants/store";
import { PolicyPage } from "./components/PolicyPage";

export default function ShippingPolicy() {
  const { standard, express } = DELIVERY_OPTIONS;
  return (
    <PolicyPage
      title="Shipping policy"
      description="How we pack, ship and deliver your little joys across India."
      updated="1 December 2026"
      tone="sky"
      sections={[
        {
          id: "delivery-options",
          title: "Delivery options & charges",
          content: (
            <>
              <ul>
                <li>
                  <strong>{standard.label}:</strong> {standard.eta}. ₹{standard.fee}, or <strong>free</strong> on orders above ₹
                  {FREE_SHIPPING_THRESHOLD}.
                </li>
                <li>
                  <strong>{express.label}:</strong> {express.eta} for ₹{express.fee}, available in most metro and tier-1 cities.
                </li>
              </ul>
              <p>Business days are Monday to Saturday, excluding public holidays.</p>
            </>
          ),
        },
        {
          id: "processing",
          title: "Order processing",
          content: (
            <p>
              Orders placed before 2 pm are packed the same day. Everything is checked for quality, bubble-wrapped and sealed
              in our signature pastel boxes so keychains, clips and notebooks arrive in perfect shape.
            </p>
          ),
        },
        {
          id: "gift-wrap",
          title: "Gift wrapping",
          content: (
            <p>
              Add gift wrap at checkout for ₹{GIFT_WRAP_FEE}. We hide all prices and include your handwritten note – perfect
              for birthdays, return gifts and Rakhi.
            </p>
          ),
        },
        {
          id: "tracking",
          title: "Tracking your order",
          content: (
            <p>
              You'll get updates by email at every step. You can also follow live progress from{" "}
              <Link to="/orders" className="font-bold text-brand hover:underline">
                My orders
              </Link>{" "}
              once signed in.
            </p>
          ),
        },
        {
          id: "delays",
          title: "Delays & failed deliveries",
          content: (
            <>
              <p>
                Weather, festivals or courier issues can occasionally cause delays. We'll let you know if anything changes.
              </p>
              <p>
                If a delivery fails three times or the address is incorrect, the parcel returns to us and we'll contact you to
                reship or refund (minus shipping charges).
              </p>
            </>
          ),
        },
        {
          id: "areas",
          title: "Where we deliver",
          content: (
            <p>
              We ship to 19,000+ PIN codes across India. Use the PIN code checker on any product page to see your delivery date.
              International shipping is coming soon.
            </p>
          ),
        },
      ]}
    />
  );
}
