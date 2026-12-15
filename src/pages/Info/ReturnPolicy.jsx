import { Link } from "react-router-dom";
import { SUPPORT_EMAIL } from "@/constants/store";
import { PolicyPage } from "./components/PolicyPage";

export default function ReturnPolicy() {
  return (
    <PolicyPage
      title="Returns & refunds"
      description="Not quite right? Here's how we make it right, quickly and kindly."
      updated="1 December 2026"
      tone="mint"
      sections={[
        {
          id: "damaged",
          title: "Damaged or wrong item",
          content: (
            <p>
              If something arrives damaged, defective or isn't what you ordered, tell us within <strong>7 days of delivery</strong>{" "}
              with an unboxing photo or video. We'll send a free replacement or a full refund – your choice.
            </p>
          ),
        },
        {
          id: "change-of-mind",
          title: "Change of mind",
          content: (
            <p>
              Unused items in their original packaging can be returned within 7 days of delivery. Once we receive and check the
              item, we refund the product amount (shipping charges are non-refundable).
            </p>
          ),
        },
        {
          id: "non-returnable",
          title: "Items that can't be returned",
          content: (
            <ul>
              <li>Personalised or custom-name keychains</li>
              <li>Stickers, washi tapes and sticky notes once opened</li>
              <li>Hair accessories, for hygiene reasons, unless damaged</li>
              <li>Gift cards and free gifts</li>
            </ul>
          ),
        },
        {
          id: "how-to",
          title: "How to request a return",
          content: (
            <ul>
              <li>
                Email <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-brand hover:underline">{SUPPORT_EMAIL}</a> with
                your order ID and photos.
              </li>
              <li>We'll arrange a free pickup within 2–3 business days.</li>
              <li>Pack the item securely in its original packaging.</li>
            </ul>
          ),
        },
        {
          id: "refunds",
          title: "Refund timelines",
          content: (
            <>
              <p>
                Refunds go back to your original payment method within <strong>5–7 business days</strong> after approval. For cash
                on delivery orders, we refund to your bank account or UPI ID.
              </p>
              <p>
                You can cancel any order before it ships from the{" "}
                <Link to="/orders" className="font-bold text-brand hover:underline">
                  order details page
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
