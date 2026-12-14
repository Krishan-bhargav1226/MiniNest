import { useState } from "react";
import { Form, Formik } from "formik";
import { ArrowLeft, Banknote, CreditCard, LockKeyhole, MapPin, ShieldCheck, Smartphone } from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { TextField } from "@/components/forms/TextField";
import { CheckoutSteps } from "@/components/order/CheckoutSteps";
import { OrderSummary } from "@/components/order/OrderSummary";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PAYMENT_OPTIONS, STORAGE_KEYS } from "@/constants/store";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { formatAddress } from "@/lib/addresses";
import { inr } from "@/lib/money";
import { createOrder } from "@/lib/orders";
import { readJson, removeKey, writeJson } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { cardSchema, upiSchema } from "@/schemas/checkout.schema";
import type { PaymentMethod, PendingPayment } from "@/types";
import { CardPreview } from "./components/CardPreview";

const methodIcons = { upi: Smartphone, card: CreditCard, cod: Banknote } as const;
const UPI_APPS = ["okaxis", "oksbi", "ybl", "paytm"];

const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

export default function Payment() {
  const [pending] = useState(() => readJson<PendingPayment | null>(STORAGE_KEYS.payment, null, "session"));
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [processing, setProcessing] = useState(false);
  const { removeLines, removeCoupon } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  if (!pending?.items.length) return <Navigate to="/checkout" replace state={location.state} />;

  const placeOrder = async () => {
    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const order = createOrder(pending, method);
    if (pending.mode === "cart") {
      removeLines(pending.items.map((line) => line.key));
      if (pending.couponCode) removeCoupon();
    }
    removeKey(STORAGE_KEYS.payment, "session");
    removeKey(STORAGE_KEYS.checkout, "session");
    writeJson(STORAGE_KEYS.lastOrder, order.id, "session");
    showToast(method === "cod" ? "Order placed! Pay when it arrives." : "Payment successful!");
    navigate("/order-success", { replace: true, state: { orderId: order.id } });
  };

  const payLabel = method === "cod" ? `Place order · ${inr(pending.totals.total)}` : `Pay ${inr(pending.totals.total)}`;

  return (
    <div className="container-app py-8 pb-12">
      <CheckoutSteps current="Payment" />
      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-semibold text-ink sm:text-4xl">How would you like to pay?</h1>
        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-success">
          <ShieldCheck className="h-4 w-4" /> 100% secure payments
        </p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-6">
          <Card className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-mint-soft text-mint">
              <MapPin className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-ink">
                Delivering to {pending.address.name} <span className="font-bold text-ink-muted">· +91 {pending.address.phone}</span>
              </p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-ink-muted">{formatAddress(pending.address)}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/checkout", { state: location.state })}
              className="shrink-0 cursor-pointer rounded-full px-3 py-2 text-sm font-extrabold text-brand hover:bg-brand-soft"
            >
              Change
            </button>
          </Card>

          <Card padded={false} className="overflow-hidden">
            <div role="tablist" aria-label="Payment method" className="grid grid-cols-3 border-b border-line">
              {(Object.keys(PAYMENT_OPTIONS) as PaymentMethod[]).map((id) => {
                const Icon = methodIcons[id];
                const active = method === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMethod(id)}
                    className={cn(
                      "relative flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-1 px-2 text-[13px] font-extrabold transition-colors sm:flex-row sm:gap-2 sm:text-sm",
                      active ? "bg-brand-soft/60 text-brand-dark" : "text-ink-muted hover:bg-page hover:text-ink",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {id === "card" ? "Card" : PAYMENT_OPTIONS[id].label}
                    {active ? <span className="absolute inset-x-4 bottom-0 h-1 rounded-t-full bg-brand" /> : null}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="p-5 sm:p-6">
              <p className="mb-5 text-sm text-ink-muted">{PAYMENT_OPTIONS[method].detail}</p>

              {method === "upi" ? (
                <Formik initialValues={{ upiId: "" }} validationSchema={upiSchema} onSubmit={placeOrder}>
                  {({ values, setFieldValue }) => (
                    <Form noValidate className="space-y-4">
                      <TextField name="upiId" label="UPI ID" placeholder="yourname@okaxis" autoComplete="off" required />
                      <div className="flex flex-wrap gap-2">
                        {UPI_APPS.map((handle) => (
                          <button
                            key={handle}
                            type="button"
                            onClick={() => setFieldValue("upiId", `${values.upiId.split("@")[0] || "name"}@${handle}`)}
                            className="cursor-pointer rounded-full bg-page px-3 py-1.5 text-[13px] font-bold text-ink-muted hover:bg-brand-soft hover:text-brand-dark"
                          >
                            @{handle}
                          </button>
                        ))}
                      </div>
                      <Button type="submit" size="lg" block loading={processing}>
                        <LockKeyhole className="h-4 w-4" /> {processing ? "Verifying payment…" : payLabel}
                      </Button>
                    </Form>
                  )}
                </Formik>
              ) : null}

              {method === "card" ? (
                <Formik
                  initialValues={{ number: "", name: "", expiry: "", cvv: "" }}
                  validationSchema={cardSchema}
                  onSubmit={placeOrder}
                >
                  {({ values }) => (
                    <Form noValidate className="grid gap-5 md:grid-cols-[1fr_260px] md:items-start">
                      <div className="space-y-4">
                        <div className="space-y-4">
                          <TextField
                            name="number"
                            label="Card number"
                            placeholder="1234 5678 9012 3456"
                            inputMode="numeric"
                            autoComplete="cc-number"
                            maxLength={19}
                            format={formatCardNumber}
                            required
                          />
                          <TextField name="name" label="Name on card" autoComplete="cc-name" required />
                          <div className="grid grid-cols-2 gap-4">
                            <TextField
                              name="expiry"
                              label="Expiry"
                              placeholder="MM/YY"
                              inputMode="numeric"
                              autoComplete="cc-exp"
                              maxLength={5}
                              format={formatExpiry}
                              required
                            />
                            <TextField
                              name="cvv"
                              label="CVV"
                              type="password"
                              digitsOnly
                              inputMode="numeric"
                              autoComplete="cc-csc"
                              maxLength={4}
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" size="lg" block loading={processing}>
                          <LockKeyhole className="h-4 w-4" /> {processing ? "Processing…" : payLabel}
                        </Button>
                      </div>
                      <CardPreview number={values.number} name={values.name} expiry={values.expiry} />
                    </Form>
                  )}
                </Formik>
              ) : null}

              {method === "cod" ? (
                <div className="space-y-4">
                  <div className="rounded-lg bg-sun-soft p-4 text-sm text-ink">
                    Please keep <strong>{inr(pending.totals.total)}</strong> handy. Our delivery partner accepts cash and UPI at
                    the door.
                  </div>
                  <Button size="lg" block loading={processing} onClick={placeOrder}>
                    {processing ? "Placing order…" : payLabel}
                  </Button>
                </div>
              ) : null}

              <p className="mt-4 text-center text-xs text-ink-faint">
                This is a demo store – no real money is charged.
              </p>
            </div>
          </Card>

          <button
            type="button"
            onClick={() => navigate("/checkout", { state: location.state })}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-extrabold text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Back to address
          </button>
        </div>

        <div className="lg:sticky lg:top-36 lg:self-start">
          <OrderSummary lines={pending.items} totals={pending.totals} couponCode={pending.couponCode}>
            {pending.giftWrap ? (
              <p className="rounded-lg bg-peach-soft px-3 py-2 text-[13px] font-bold text-ink">
                Gift wrapped{pending.giftMessage ? ` · “${pending.giftMessage}”` : ""}
              </p>
            ) : null}
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
