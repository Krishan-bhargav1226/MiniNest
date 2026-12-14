import { useState } from "react";
import { Form, Formik } from "formik";
import { Lock, ShieldCheck } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { STORAGE_KEYS } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { readJson, removeKey } from "@/lib/storage";
import { resetSchema, type ResetValues } from "@/schemas/auth.schema";
import type { ResetSession } from "@/types";
import { FormError } from "@/components/forms/FormError";
import { AuthHeading } from "./components/AuthHeading";
import { PasswordStrength } from "@/components/forms/PasswordStrength";

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [session] = useState(() => readJson<ResetSession | null>(STORAGE_KEYS.passwordReset, null, "session"));
  const [error, setError] = useState("");

  if (!session?.verified) return <Navigate to={session ? "/verify-otp" : "/forgot-password"} replace />;

  const submit = async (values: ResetValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const result = resetPassword(session.email, values.password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    removeKey(STORAGE_KEYS.passwordReset, "session");
    showToast("Password updated! Sign in with your new password.");
    navigate("/login", { replace: true, state: { email: session.email } });
  };

  return (
    <div className="animate-fade-in">
      <AuthHeading
        icon={<ShieldCheck className="h-7 w-7" />}
        title="Set a new password"
        description="Pick something memorable that you haven't used here before."
      />
      <Formik initialValues={{ password: "", confirmPassword: "" }} validationSchema={resetSchema} onSubmit={submit}>
        {({ values, isSubmitting }) => (
          <Form noValidate className="space-y-5">
            <FormError message={error} />
            <div>
              <TextField
                name="password"
                label="New password"
                type="password"
                autoComplete="new-password"
                icon={<Lock className="h-4 w-4" />}
                required
              />
              <PasswordStrength value={values.password} />
            </div>
            <TextField
              name="confirmPassword"
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              icon={<Lock className="h-4 w-4" />}
              required
            />
            <Button type="submit" size="lg" block loading={isSubmitting}>
              Update password
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
