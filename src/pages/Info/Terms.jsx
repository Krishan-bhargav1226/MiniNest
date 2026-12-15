import { Link } from "react-router-dom";
import { APP_NAME } from "@/constants/store";
import { PolicyPage } from "./components/PolicyPage";

export default function Terms() {
  return (
    <PolicyPage
      title="Terms & conditions"
      description={`The simple rules for shopping with ${APP_NAME}.`}
      updated="1 December 2026"
      tone="peach"
      sections={[
        {
          id: "using",
          title: "Using our store",
          content: (
            <p>
              By browsing or buying from {APP_NAME}, you agree to these terms. You must be 13 or older to create an account; if
              you're under 18, please shop with a parent or guardian's permission.
            </p>
          ),
        },
        {
          id: "account",
          title: "Your account",
          content: (
            <p>
              Keep your password private and let us know if you notice anything unusual. You're responsible for activity on your
              account.
            </p>
          ),
        },
        {
          id: "products",
          title: "Products & pricing",
          content: (
            <>
              <p>
                Many of our keychains and accessories are handmade, so colours and sizes may vary slightly from photos. That's
                part of their charm.
              </p>
              <p>
                Prices are in Indian Rupees and include all taxes. We may update prices or stock without notice, but the price
                you pay is the one shown at checkout.
              </p>
            </>
          ),
        },
        {
          id: "coupons",
          title: "Coupons & offers",
          content: (
            <ul>
              <li>One coupon per order; coupons can't be exchanged for cash.</li>
              <li>Minimum order values and maximum discounts apply as mentioned.</li>
              <li>We may withdraw offers that are misused.</li>
            </ul>
          ),
        },
        {
          id: "orders",
          title: "Orders & cancellations",
          content: (
            <p>
              An order is confirmed once you receive an order ID. You can cancel before it ships. See our{" "}
              <Link to="/shipping-policy" className="font-bold text-brand hover:underline">
                shipping
              </Link>{" "}
              and{" "}
              <Link to="/return-policy" className="font-bold text-brand hover:underline">
                return
              </Link>{" "}
              policies for details.
            </p>
          ),
        },
        {
          id: "content",
          title: "Content & reviews",
          content: (
            <p>
              Photos, designs and text on this site belong to {APP_NAME} or our makers. Reviews you post should be honest and
              respectful; we may remove anything offensive.
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          content: <p>These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction.</p>,
        },
      ]}
    />
  );
}
