import { useState } from "react";
import { Form, Formik } from "formik";
import { ArrowLeft, KeyRound, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { STORAGE_KEYS } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { writeJson } from "@/lib/storage";
import { forgotSchema, type ForgotValues } from "@/schemas/auth.schema";
import type { ResetSession } from "@/types";
import { FormError } from "@/components/forms/FormError";
import { AuthHeading } from "./components/AuthHeading";

export default function ForgotPassword() {
  const { accountExists } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const submit = async (values: ForgotValues) => {
    if (!accountExists(values.email)) {
      setError("We couldn't find an account with that email.");
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 700));
    const session: ResetSession = {
      email: values.email.trim().toLowerCase(),
      otp: String(Math.floor(100000 + Math.random() * 900000)),
      sentAt: Date.now(),
      verified: false,
    };
    writeJson(STORAGE_KEYS.passwordReset, session, "session");
    showToast("We've sent a 6-digit code to your email");
    navigate("/verify-otp");
  };

  return (
    <div className="animate-fade-in">
      <AuthHeading
        icon={<KeyRound className="h-7 w-7" />}
        title="Forgot your password?"
        description="No worries! Enter the email you signed up with and we'll send you a code to reset it."
      />
      <Formik initialValues={{ email: "" }} validationSchema={forgotSchema} onSubmit={submit}>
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
            <Button type="submit" size="lg" block loading={isSubmitting}>
              Send reset code
            </Button>
          </Form>
        )}
      </Formik>
      <Link
        to="/login"
        className="mx-auto mt-8 flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-sm font-extrabold text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to sign in
      </Link>
    </div>
  );
}
