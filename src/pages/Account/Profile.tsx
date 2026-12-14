import { Form, Formik } from "formik";
import { Cake, Lock, Mail, Phone, UserRound } from "lucide-react";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { initials } from "@/lib/utils";
import { profileSchema, type ProfileValues } from "@/schemas/contact.schema";
import { AccountHeading } from "./components/AccountHeading";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  if (!user) return null;

  const submit = async (values: ProfileValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    updateUser({ name: values.name.trim(), phone: values.phone, birthday: values.birthday || undefined });
    showToast("Profile updated");
  };

  return (
    <>
      <AccountHeading title="My profile" description="Keep your details up to date for smooth deliveries." />
      <Card>
        <div className="mb-6 flex items-center gap-4 border-b border-line pb-6">
          <span className="sticker grid h-16 w-16 place-items-center rounded-full bg-brand font-display text-2xl font-semibold text-white shadow-clay [--tilt:-4deg]">
            {initials(user.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xl font-semibold text-ink">{user.name}</p>
            <p className="truncate text-sm text-ink-muted">{user.email}</p>
          </div>
        </div>

        <Formik
          initialValues={{ name: user.name, phone: user.phone, birthday: user.birthday ?? "" }}
          validationSchema={profileSchema}
          onSubmit={submit}
          enableReinitialize
        >
          {({ isSubmitting, dirty }) => (
            <Form noValidate className="grid gap-5 sm:grid-cols-2">
              <TextField name="name" label="Full name" autoComplete="name" icon={<UserRound className="h-4 w-4" />} required />
              <TextField
                name="phone"
                label="Mobile number"
                type="tel"
                digitsOnly
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel-national"
                icon={<Phone className="h-4 w-4" />}
                required
              />
              <div className="min-w-0">
                <label htmlFor="profile-email" className="mb-1.5 block text-sm font-bold text-ink">
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <input id="profile-email" value={user.email} readOnly className="field cursor-not-allowed pl-11 pr-11 text-ink-muted" />
                  <Lock className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                </div>
                <p className="mt-1.5 text-[13px] text-ink-faint">Your sign-in email can't be changed</p>
              </div>
              <TextField
                name="birthday"
                label="Birthday"
                type="date"
                icon={<Cake className="h-4 w-4" />}
                hint="We'll send you a little treat"
              />
              <div className="sm:col-span-2">
                <Button type="submit" loading={isSubmitting} disabled={!dirty}>
                  Save changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Card>

      <Card className="mt-6">
        <CardTitle
          icon={<Lock className="h-5 w-5" />}
          title="Password & security"
          description="Change your password regularly to keep your account safe."
          action={
            <Button to="/change-password" variant="outline" size="sm">
              Change
            </Button>
          }
        />
      </Card>
    </>
  );
}
