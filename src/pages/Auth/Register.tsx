import { useState } from "react";
import { Form, Formik } from "formik";
import { Lock, Mail, Phone, UserRound, UserRoundPlus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckboxField } from "@/components/forms/CheckboxField";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { registerInitialValues, registerSchema, type RegisterValues } from "@/schemas/auth.schema";
import { FormError } from "@/components/forms/FormError";
import { AuthHeading } from "./components/AuthHeading";
import { PasswordStrength } from "@/components/forms/PasswordStrength";

export default function Register() {
  const { register, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: string } | null;
  const [error, setError] = useState("");

  const submit = (values: RegisterValues) => {
    const result = register(values);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    login({ email: values.email, password: values.password, rememberMe: true });
    showToast(`Welcome to the nest, ${values.name.trim().split(" ")[0]}! Use FIRST20 on your first order.`);
    navigate(state?.from ?? "/dashboard", { replace: true });
  };

  return (
    <div className="animate-fade-in">
      <AuthHeading
        icon={<UserRoundPlus className="h-7 w-7" />}
        title="Create your account"
        description="Join for 20% off your first order, faster checkout and order tracking."
      />

      <Formik initialValues={registerInitialValues} validationSchema={registerSchema} onSubmit={submit}>
        {({ values, isSubmitting }) => (
          <Form noValidate className="space-y-5" onChange={() => setError("")}>
            <FormError message={error} />
            <TextField name="name" label="Full name" autoComplete="name" icon={<UserRound className="h-4 w-4" />} required />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                icon={<Mail className="h-4 w-4" />}
                required
              />
              <TextField
                name="phone"
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                digitsOnly
                maxLength={10}
                autoComplete="tel-national"
                icon={<Phone className="h-4 w-4" />}
                required
              />
            </div>
            <div>
              <TextField
                name="password"
                label="Password"
                type="password"
                autoComplete="new-password"
                hint="At least 8 characters with a letter and a number"
                icon={<Lock className="h-4 w-4" />}
                required
              />
              <PasswordStrength value={values.password} />
            </div>
            <TextField
              name="confirmPassword"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              icon={<Lock className="h-4 w-4" />}
              required
            />
            <CheckboxField name="acceptTerms">
              I agree to the{" "}
              <Link to="/terms" className="font-bold text-brand hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link to="/privacy-policy" className="font-bold text-brand hover:underline">
                Privacy Policy
              </Link>
            </CheckboxField>
            <Button type="submit" size="lg" block loading={isSubmitting}>
              Create account
            </Button>
          </Form>
        )}
      </Formik>

      <p className="mt-8 text-center text-[15px] text-ink-muted">
        Already have an account?{" "}
        <Link to="/login" state={state} className="font-extrabold text-brand hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
