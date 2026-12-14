import { useEffect, useState } from "react";
import { Form, Formik } from "formik";
import { ArrowLeft, Info, MailCheck } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { STORAGE_KEYS } from "@/constants/store";
import { useToast } from "@/context/ToastContext";
import { readJson, writeJson } from "@/lib/storage";
import { otpSchema, type OtpValues } from "@/schemas/auth.schema";
import type { ResetSession } from "@/types";
import { FormError } from "@/components/forms/FormError";
import { AuthHeading } from "./components/AuthHeading";
import { OtpInput } from "./components/OtpInput";

const RESEND_AFTER = 30;

const maskEmail = (email: string) => {
  const [name, domain] = email.split("@");
  return `${name.slice(0, 2)}${"•".repeat(Math.max(1, name.length - 2))}@${domain}`;
};

export default function VerifyOtp() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [session, setSession] = useState(() => readJson<ResetSession | null>(STORAGE_KEYS.passwordReset, null, "session"));
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!session) return <Navigate to="/forgot-password" replace />;

  const wait = Math.max(0, RESEND_AFTER - Math.floor((now - session.sentAt) / 1000));

  const submit = async (values: OtpValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (values.otp !== session.otp) {
      setError("That code doesn't match. Check the latest email and try again.");
      return;
    }
    writeJson(STORAGE_KEYS.passwordReset, { ...session, verified: true }, "session");
    navigate("/reset-password", { replace: true });
  };

  const resend = () => {
    const next: ResetSession = {
      ...session,
      otp: String(Math.floor(100000 + Math.random() * 900000)),
      sentAt: Date.now(),
    };
    writeJson(STORAGE_KEYS.passwordReset, next, "session");
    setSession(next);
    setNow(Date.now());
    setError("");
    showToast("A new code is on its way");
  };

  return (
    <div className="animate-fade-in">
      <AuthHeading
        icon={<MailCheck className="h-7 w-7" />}
        title="Check your inbox"
        description={
          <>
            Enter the 6-digit code we sent to <strong className="text-ink">{maskEmail(session.email)}</strong>
          </>
        }
      />

      <div className="mb-6 flex items-start gap-2 rounded-lg bg-sky-soft px-4 py-3 text-sm text-ink">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
        <span>
          Demo store: your code is <strong className="tracking-widest">{session.otp}</strong>
        </span>
      </div>

      <Formik initialValues={{ otp: "" }} validationSchema={otpSchema} onSubmit={submit}>
        {({ values, errors, touched, submitCount, setFieldValue, isSubmitting }) => (
          <Form noValidate className="space-y-5">
            <FormError message={error} />
            <div>
              <OtpInput
                value={values.otp}
                invalid={Boolean(error) || Boolean(errors.otp && (touched.otp || submitCount > 0))}
                onChange={(otp) => {
                  setError("");
                  setFieldValue("otp", otp);
                }}
              />
              {errors.otp && submitCount > 0 ? (
                <p className="mt-2 text-[13px] font-semibold text-danger">{errors.otp}</p>
              ) : null}
            </div>
            <Button type="submit" size="lg" block loading={isSubmitting} disabled={values.otp.length < 6}>
              Verify code
            </Button>
          </Form>
        )}
      </Formik>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Didn't get it?{" "}
        {wait > 0 ? (
          <span className="font-bold text-ink-faint">Resend in 0:{String(wait).padStart(2, "0")}</span>
        ) : (
          <button type="button" onClick={resend} className="cursor-pointer font-extrabold text-brand hover:underline">
            Resend code
          </button>
        )}
      </p>
      <Link
        to="/forgot-password"
        className="mx-auto mt-6 flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-sm font-extrabold text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Use a different email
      </Link>
    </div>
  );
}
