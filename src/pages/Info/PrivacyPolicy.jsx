import { APP_NAME, SUPPORT_EMAIL } from "@/constants/store";
import { PolicyPage } from "./components/PolicyPage";

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy policy"
      description={`How ${APP_NAME} collects, uses and protects your information.`}
      updated="1 December 2026"
      tone="lilac"
      sections={[
        {
          id: "collect",
          title: "What we collect",
          content: (
            <ul>
              <li>Account details: name, email, mobile number and optional birthday</li>
              <li>Delivery addresses you save or enter at checkout</li>
              <li>Order history, wishlist and recently viewed products</li>
              <li>Basic device and usage data to keep the site fast and secure</li>
            </ul>
          ),
        },
        {
          id: "use",
          title: "How we use it",
          content: (
            <ul>
              <li>To process, ship and support your orders</li>
              <li>To send order updates and, if you opt in, offers and new drops</li>
              <li>To personalise recommendations and improve the store</li>
              <li>To prevent fraud and keep your account safe</li>
            </ul>
          ),
        },
        {
          id: "payments",
          title: "Payments",
          content: (
            <p>
              Payments are handled by certified payment partners. We never see or store your full card number, CVV or UPI PIN.
            </p>
          ),
        },
        {
          id: "sharing",
          title: "Sharing your data",
          content: (
            <p>
              We only share what's needed with delivery and payment partners to fulfil your order. We never sell your personal
              information.
            </p>
          ),
        },
        {
          id: "choices",
          title: "Your choices",
          content: (
            <p>
              You can update your profile and addresses anytime from your account, unsubscribe from emails with one click, or
              ask us to delete your account by writing to{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-brand hover:underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          ),
        },
        {
          id: "cookies",
          title: "Cookies & local storage",
          content: (
            <p>
              We use your browser's storage to remember your bag, wishlist and sign-in so you don't lose them between visits.
            </p>
          ),
        },
      ]}
    />
  );
}
