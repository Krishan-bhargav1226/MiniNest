import { useFormikContext } from "formik";
import { Mail, Phone, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { INDIAN_STATES } from "@/schemas/checkout.schema";
import type { AddressInput } from "@/types";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

const TYPES: AddressInput["type"][] = ["Home", "Work", "Other"];

/** Address inputs for any Formik form whose values extend AddressInput. */
export function AddressFields({ withEmail = false }: { withEmail?: boolean }) {
  const { values, setFieldValue } = useFormikContext<AddressInput>();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField name="name" label="Full name" required autoComplete="name" icon={<UserRound className="h-4 w-4" />} />
      <TextField
        name="phone"
        label="Mobile number"
        type="tel"
        required
        digitsOnly
        maxLength={10}
        inputMode="numeric"
        autoComplete="tel-national"
        icon={<Phone className="h-4 w-4" />}
      />
      {withEmail ? (
        <TextField
          name="email"
          label="Email for order updates"
          type="email"
          required
          autoComplete="email"
          icon={<Mail className="h-4 w-4" />}
          className="sm:col-span-2"
        />
      ) : null}
      <TextField
        name="address"
        label="House no., street, area"
        required
        multiline
        rows={2}
        autoComplete="street-address"
        className="sm:col-span-2"
      />
      <TextField name="landmark" label="Landmark" placeholder="Optional" />
      <TextField name="pincode" label="PIN code" required digitsOnly maxLength={6} inputMode="numeric" autoComplete="postal-code" />
      <TextField name="city" label="City" required autoComplete="address-level2" />
      <SelectField name="state" label="State" required options={INDIAN_STATES} />
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-bold text-ink">Save as</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={values.type === type}
              onClick={() => setFieldValue("type", type)}
              className={cn(
                "min-h-[40px] cursor-pointer rounded-full border-2 px-4 text-sm font-extrabold transition-colors",
                values.type === type ? "border-brand bg-brand-soft text-brand-dark" : "border-line-strong text-ink-muted hover:text-ink",
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
