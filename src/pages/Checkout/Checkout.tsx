import { useMemo, useState } from "react";
import { Form, Formik, yupToFormErrors, type FormikErrors } from "formik";
import { ArrowRight, Gift, Home, Plus, Truck } from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { AddressFields } from "@/components/forms/AddressFields";
import { CheckboxField } from "@/components/forms/CheckboxField";
import { TextField } from "@/components/forms/TextField";
import { CheckoutSteps } from "@/components/order/CheckoutSteps";
import { OrderSummary } from "@/components/order/OrderSummary";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { DELIVERY_OPTIONS, GIFT_WRAP_FEE, STORAGE_KEYS } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { formatAddress, getAddresses, upsertAddress } from "@/lib/addresses";
import { inr } from "@/lib/money";
import { computeTotals, deliveryFee } from "@/lib/pricing";
import { readJson, writeJson } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { checkoutAddressSchema, emptyAddress } from "@/schemas/checkout.schema";
import type { AddressInput, CartLine, DeliveryMethod, PendingPayment } from "@/types";

type Values = AddressInput & {
  email: string;
  savedId: string;
  saveAddress: boolean;
  deliveryMethod: DeliveryMethod;
  giftWrap: boolean;
  giftMessage: string;
};

const NEW_ADDRESS = "";

export default function Checkout() {
  const { user } = useAuth();
  const { lines, couponCode } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const buyNow = (location.state as { buyNow?: CartLine } | null)?.buyNow;
  const mode: PendingPayment["mode"] = buyNow ? "buyNow" : "cart";
  const items = useMemo(() => (buyNow ? [buyNow] : lines), [buyNow, lines]);
  const [saved] = useState(() => (user ? getAddresses(user.email) : []));

  const initialValues = useMemo<Values>(() => {
    const previous = readJson<PendingPayment | null>(STORAGE_KEYS.payment, null, "session");
    const preferred = saved.find((a) => a.isDefault) ?? saved[0];
    return {
      ...emptyAddress,
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      ...(previous?.mode === mode ? previous.address : {}),
      email: previous?.address.email || user?.email || "",
      savedId: preferred?.id ?? NEW_ADDRESS,
      saveAddress: saved.length === 0,
      deliveryMethod: previous?.deliveryMethod ?? "standard",
      giftWrap: previous?.giftWrap ?? false,
      giftMessage: previous?.giftMessage ?? "",
    };
  }, [saved, user, mode]);

  if (!items.length) return <Navigate to="/cart" replace />;

  const validate = (values: Values): FormikErrors<Values> => {
    const errors: FormikErrors<Values> = {};
    if (values.giftMessage.length > 150) errors.giftMessage = "Keep it under 150 characters";
    if (values.savedId !== NEW_ADDRESS) return errors;
    try {
      checkoutAddressSchema.validateSync(values, { abortEarly: false });
      return errors;
    } catch (error) {
      return { ...errors, ...yupToFormErrors<Values>(error) };
    }
  };

  const submit = (values: Values) => {
    const picked = saved.find((a) => a.id === values.savedId);
    const { savedId: _savedId, saveAddress, deliveryMethod, giftWrap, giftMessage, ...fields } = values;
    let address: AddressInput;
    if (picked) {
      const { id: _id, ...rest } = picked;
      address = { ...rest, email: rest.email || values.email || user?.email };
    } else {
      address = { ...fields, name: fields.name.trim(), address: fields.address.trim() };
      if (saveAddress && user) upsertAddress(user.email, address);
    }

    const pending: PendingPayment = {
      mode,
      items,
      address,
      deliveryMethod,
      giftWrap,
      giftMessage: giftWrap ? giftMessage.trim() : "",
      couponCode,
      totals: computeTotals({ lines: items, couponCode, deliveryMethod, giftWrap }),
    };
    writeJson(STORAGE_KEYS.payment, pending, "session");
    navigate("/payment", { state: buyNow ? { buyNow } : undefined });
  };

  return (
    <div className="container-app py-8">
      <CheckoutSteps current="Address" />
      <h1 className="mt-8 text-3xl font-semibold text-ink sm:text-4xl">Where should we send your goodies?</h1>
      {mode === "buyNow" ? (
        <p className="mt-2 text-[15px] text-ink-muted">Quick checkout for just this item – your bag stays untouched.</p>
      ) : null}

      <Formik initialValues={initialValues} validate={validate} onSubmit={submit}>
        {({ values, setFieldValue, isSubmitting }) => {
          const totals = computeTotals({
            lines: items,
            couponCode,
            deliveryMethod: values.deliveryMethod,
            giftWrap: values.giftWrap,
          });
          const usingNew = values.savedId === NEW_ADDRESS;

          return (
            <Form noValidate className="mt-6 grid gap-8 pb-28 lg:grid-cols-[1fr_380px] lg:pb-0">
              <div className="min-w-0 space-y-6">
                <Card>
                  <CardTitle icon={<Home className="h-5 w-5" />} title="Delivery address" description="We deliver across India" />
                  {saved.length ? (
                    <div role="radiogroup" aria-label="Saved addresses" className="grid gap-3 sm:grid-cols-2">
                      {saved.map((address) => (
                        <button
                          key={address.id}
                          type="button"
                          role="radio"
                          aria-checked={values.savedId === address.id}
                          onClick={() => setFieldValue("savedId", address.id)}
                          className={cn(
                            "cursor-pointer rounded-lg border-2 p-4 text-left transition-colors duration-base",
                            values.savedId === address.id
                              ? "border-brand bg-brand-soft/50"
                              : "border-line hover:border-line-strong",
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "h-4 w-4 rounded-full border-2",
                                values.savedId === address.id ? "border-[5px] border-brand" : "border-ink/25",
                              )}
                            />
                            <span className="font-extrabold text-ink">{address.name}</span>
                            <span className="rounded-full bg-page px-2 py-0.5 text-[11px] font-extrabold uppercase text-ink-muted">
                              {address.type}
                            </span>
                          </span>
                          <span className="mt-2 block text-[13px] leading-relaxed text-ink-muted">{formatAddress(address)}</span>
                          <span className="mt-1 block text-[13px] font-bold text-ink">+91 {address.phone}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        role="radio"
                        aria-checked={usingNew}
                        onClick={() => setFieldValue("savedId", NEW_ADDRESS)}
                        className={cn(
                          "flex min-h-[120px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-sm font-extrabold transition-colors",
                          usingNew ? "border-brand bg-brand-soft/50 text-brand-dark" : "border-line-strong text-ink-muted hover:text-ink",
                        )}
                      >
                        <Plus className="h-5 w-5" /> Deliver to a new address
                      </button>
                    </div>
                  ) : null}

                  {usingNew ? (
                    <div className={cn(saved.length && "mt-6 border-t border-line pt-6")}>
                      <AddressFields withEmail />
                      <CheckboxField name="saveAddress" className="mt-4">
                        Save this address for faster checkout next time
                      </CheckboxField>
                    </div>
                  ) : null}
                </Card>

                <Card>
                  <CardTitle icon={<Truck className="h-5 w-5" />} title="Delivery speed" />
                  <div role="radiogroup" aria-label="Delivery speed" className="grid gap-3 sm:grid-cols-2">
                    {(Object.keys(DELIVERY_OPTIONS) as DeliveryMethod[]).map((method) => {
                      const option = DELIVERY_OPTIONS[method];
                      const fee = deliveryFee(method, totals.subtotal);
                      const active = values.deliveryMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setFieldValue("deliveryMethod", method)}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors",
                            active ? "border-brand bg-brand-soft/50" : "border-line hover:border-line-strong",
                          )}
                        >
                          <span
                            className={cn("mt-0.5 h-4 w-4 shrink-0 rounded-full border-2", active ? "border-[5px] border-brand" : "border-ink/25")}
                          />
                          <span className="flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="font-extrabold text-ink">{option.label}</span>
                              <span className={cn("text-sm font-extrabold", fee === 0 ? "text-success" : "text-ink")}>
                                {fee === 0 ? "FREE" : inr(fee)}
                              </span>
                            </span>
                            <span className="mt-0.5 block text-[13px] text-ink-muted">{option.eta}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Card>

                <Card className={cn(values.giftWrap && "ring-2 ring-brand-ring")}>
                  <label className="flex cursor-pointer items-start gap-4">
                    <span className="sticker grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-peach-soft text-peach [--tilt:-6deg]">
                      <Gift className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold text-ink">Make it a gift</span>
                      <span className="block text-sm text-ink-muted">
                        Pastel wrap, ribbon and a handwritten note – no prices inside. +{inr(GIFT_WRAP_FEE)}
                      </span>
                    </span>
                    <input
                      type="checkbox"
                      checked={values.giftWrap}
                      onChange={(e) => setFieldValue("giftWrap", e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className="relative mt-1 h-7 w-12 shrink-0 rounded-full bg-ink/15 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-brand peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-ring"
                    />
                  </label>
                  {values.giftWrap ? (
                    <div className="mt-5">
                      <TextField
                        name="giftMessage"
                        label="Gift note"
                        multiline
                        rows={3}
                        maxLength={150}
                        placeholder="Happy birthday, bestie! Stay cute forever."
                        hint={`${150 - values.giftMessage.length} characters left`}
                      />
                    </div>
                  ) : null}
                </Card>
              </div>

              <div className="lg:sticky lg:top-36 lg:self-start">
                <OrderSummary lines={items} totals={totals} couponCode={couponCode}>
                  <Button type="submit" size="lg" block loading={isSubmitting} className="hidden lg:inline-flex">
                    Continue to payment <ArrowRight className="h-4 w-4" />
                  </Button>
                </OrderSummary>
              </div>

              <div className="fixed inset-x-0 bottom-[88px] z-30 px-3 lg:hidden">
                <div className="mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-surface p-2 pl-4 shadow-lift ring-1 ring-line">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ink-muted">Total</p>
                    <p className="text-lg font-extrabold text-ink">{inr(totals.total)}</p>
                  </div>
                  <Button type="submit">
                    Payment <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}
