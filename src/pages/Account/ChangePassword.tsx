import { useState } from "react";
import { Form, Formik } from "formik";
import { KeyRound, Lock } from "lucide-react";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { changePasswordSchema, type ChangePasswordValues } from "@/schemas/auth.schema";
import { FormError } from "@/components/forms/FormError";
import { PasswordStrength } from "@/components/forms/PasswordStrength";
import { AccountHeading } from "./components/AccountHeading";

const initialValues: ChangePasswordValues = { currentPassword: "", password: "", confirmPassword: "" };

export default function ChangePassword() {
  const { changePassword } = useAuth();
  const { showToast } = useToast();
  const [error, setError] = useState("");

  const submit = async (values: ChangePasswordValues, { resetForm }: { resetForm: () => void }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = changePassword(values.currentPassword, values.password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    resetForm();
    showToast("Password changed successfully");
  };

  return (
    <>
      <AccountHeading title="Change password" description="Use at least 8 characters with a letter and a number." />
      <Card className="max-w-xl">
        <Formik initialValues={initialValues} validationSchema={changePasswordSchema} onSubmit={submit}>
          {({ values, isSubmitting }) => (
            <Form noValidate className="space-y-5" onChange={() => setError("")}>
              <FormError message={error} />
              <TextField
                name="currentPassword"
                label="Current password"
                type="password"
                autoComplete="current-password"
                icon={<KeyRound className="h-4 w-4" />}
                required
              />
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
              <Button type="submit" loading={isSubmitting}>
                Update password
              </Button>
            </Form>
          )}
        </Formik>
      </Card>
    </>
  );
}
