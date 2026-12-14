import { useState } from "react";
import { Form, Formik } from "formik";
import { MapPin, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { AddressFields } from "@/components/forms/AddressFields";
import { CheckboxField } from "@/components/forms/CheckboxField";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { deleteAddress, formatAddress, getAddresses, setDefaultAddress, upsertAddress } from "@/lib/addresses";
import { addressSchema, emptyAddress } from "@/schemas/checkout.schema";
import type { Address, AddressInput } from "@/types";
import { AccountHeading } from "./components/AccountHeading";

type Editing = { id?: string; values: AddressInput } | null;

export default function Addresses() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const email = user?.email ?? "";
  const [addresses, setAddresses] = useState<Address[]>(() => getAddresses(email));
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const startNew = () =>
    setEditing({ values: { ...emptyAddress, name: user?.name ?? "", phone: user?.phone ?? "", isDefault: !addresses.length } });

  const startEdit = (address: Address) => {
    const { id, ...values } = address;
    setEditing({ id, values: { ...emptyAddress, ...values } });
  };

  const save = (values: AddressInput) => {
    setAddresses(upsertAddress(email, { ...values, name: values.name.trim(), address: values.address.trim() }, editing?.id));
    showToast(editing?.id ? "Address updated" : "Address saved");
    setEditing(null);
  };

  const remove = (id: string) => {
    setAddresses(deleteAddress(email, id));
    setDeleting(null);
    showToast("Address removed", "info");
  };

  const makeDefault = (id: string) => {
    setAddresses(setDefaultAddress(email, id));
    showToast("Default address updated");
  };

  return (
    <>
      <AccountHeading
        title="Saved addresses"
        description="Pick a default to speed through checkout."
        action={
          !editing && addresses.length ? (
            <Button onClick={startNew}>
              <Plus className="h-4 w-4" /> Add address
            </Button>
          ) : undefined
        }
      />

      {editing ? (
        <Card className="mb-6">
          <h2 className="mb-5 text-lg font-semibold text-ink">{editing.id ? "Edit address" : "New address"}</h2>
          <Formik initialValues={editing.values} validationSchema={addressSchema} onSubmit={save}>
            <Form noValidate className="space-y-5">
              <AddressFields />
              <CheckboxField name="isDefault">Make this my default address</CheckboxField>
              <div className="flex flex-wrap gap-3">
                <Button type="submit">Save address</Button>
                <Button variant="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
              </div>
            </Form>
          </Formik>
        </Card>
      ) : null}

      {addresses.length ? (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <li key={address.id}>
              <Card className={address.isDefault ? "ring-2 ring-brand-ring" : undefined}>
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-soft text-brand">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-extrabold text-ink">{address.name}</p>
                      <Badge tone="ink">{address.type}</Badge>
                      {address.isDefault ? <Badge tone="brand">Default</Badge> : null}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{formatAddress(address)}</p>
                    <p className="mt-1 text-sm font-bold text-ink">+91 {address.phone}</p>
                  </div>
                </div>

                {deleting === address.id ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-danger/5 p-3">
                    <p className="mr-auto text-sm font-bold text-ink">Delete this address?</p>
                    <Button size="sm" variant="danger" onClick={() => remove(address.id)}>
                      Delete
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setDeleting(null)}>
                      Keep
                    </Button>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-1 border-t border-line pt-3">
                    <Button size="sm" variant="ghost" onClick={() => startEdit(address)}>
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </Button>
                    {!address.isDefault ? (
                      <Button size="sm" variant="ghost" onClick={() => makeDefault(address.id)}>
                        <Star className="h-3.5 w-3.5" /> Set default
                      </Button>
                    ) : null}
                    <Button size="sm" variant="ghost" className="text-danger" onClick={() => setDeleting(address.id)}>
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </Button>
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ul>
      ) : !editing ? (
        <EmptyState
          icon={MapPin}
          title="No saved addresses"
          description="Save your home, hostel or office address so checkout takes seconds."
          action={
            <Button onClick={startNew}>
              <Plus className="h-4 w-4" /> Add your first address
            </Button>
          }
        />
      ) : null}
    </>
  );
}
