import { useState } from "react";
import { Form, Formik } from "formik";
import { Lock, LogIn, Mail, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckboxField } from "@/components/forms/CheckboxField";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { loginInitialValues, loginSchema, type LoginValues } from "@/schemas/auth.schema";
import { FormError } from "@/components/forms/FormError";
import { AuthHeading } from "./components/AuthHeading";

const DEMO = { name: "Riya Sharma", email: "demo@mininest.in", phone: "9876543210", password: "Mini@1234" };

export default function Login() {
  const { login, register, resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: string; email?: string } | null;
  const from = state?.from ?? "/dashboard";
  const [error, setError] = useState("");

  const finish = () => {
    showToast("Welcome back! You're signed in.");
    navigate(from, { replace: true });
  };

  const submit = (values: LoginValues) => {
    const result = login(values);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    finish();
  };

  const signInAsDemo = () => {
    register(DEMO);
    resetPassword(DEMO.email, DEMO.password);
    const result = login({ email: DEMO.email, password: DEMO.password, rememberMe: true });
    if (result.ok) finish();
  };

  return (
    <div className="animate-fade-in">
      <AuthHeading
        icon={<LogIn className="h-7 w-7" />}
        title="Welcome back!"
        description="Sign in to check out faster, track orders and see your wishlist."
      />

      <Formik
        initialValues={{ ...loginInitialValues, email: state?.email ?? "" }}
        validationSchema={loginSchema}
        onSubmit={submit}
      >
        {({ isSubmitting }) => (
          <Form noValidate className="space-y-5" onChange={() => setError("")}>
            <FormError message={error} />
            <TextField
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              icon={<Mail className="h-4 w-4" />}
              required
            />
            <TextField
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              icon={<Lock className="h-4 w-4" />}
              required
            />
            <div className="flex items-center justify-between gap-3">
              <CheckboxField name="rememberMe">Keep me signed in</CheckboxField>
              <Link to="/forgot-password" className="text-sm font-extrabold text-brand hover:underline">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" size="lg" block loading={isSubmitting}>
              Sign in
            </Button>
          </Form>
        )}
      </Formik>

      <div className="my-6 flex items-center gap-3 text-xs font-extrabold uppercase tracking-wider text-ink-faint">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>

      <Button variant="outline" size="lg" block onClick={signInAsDemo}>
        <Sparkles className="h-4 w-4 text-brand" /> Explore with a demo account
      </Button>

      <p className="mt-8 text-center text-[15px] text-ink-muted">
        New to MiniNest?{" "}
        <Link to="/register" state={state} className="font-extrabold text-brand hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
