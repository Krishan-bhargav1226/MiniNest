import { Form, Formik, type FormikHelpers } from "formik";
import { AtSign, Clock, Gift, Mail, MessageCircleQuestion, Phone, Send, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { SelectField } from "@/components/forms/SelectField";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { INSTAGRAM_HANDLE, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { contactSchema, type ContactValues } from "@/schemas/contact.schema";

const TOPICS = ["Order status", "Returns & refunds", "Product question", "Bulk / return-gift order", "Feedback", "Something else"];

export default function Contact() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const channels = [
    { icon: Mail, title: "Email us", value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, tone: "bg-brand-soft text-brand" },
    { icon: Phone, title: "Call or WhatsApp", value: SUPPORT_PHONE, href: `tel:${SUPPORT_PHONE.replace(/\s/g, "")}`, tone: "bg-mint-soft text-mint" },
    {
      icon: AtSign,
      title: "Instagram DMs",
      value: INSTAGRAM_HANDLE,
      href: `https://instagram.com/${INSTAGRAM_HANDLE.replace("@", "")}`,
      tone: "bg-lilac-soft text-lilac",
    },
    { icon: Clock, title: "Support hours", value: "Mon–Sat, 10 am – 7 pm", tone: "bg-sun-soft text-sun" },
  ];

  const submit = async (_values: ContactValues, { resetForm }: FormikHelpers<ContactValues>) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    showToast("Message sent! We'll reply within 24 hours.");
    resetForm();
  };

  return (
    <div>
      <PageHeader
        eyebrow="We'd love to hear from you"
        title="Contact us"
        description="Questions about an order, a product or a bulk gift? Our small team replies to every message."
        crumbs={[{ label: "Contact" }]}
        tone="lilac"
      />

      <div className="container-app grid gap-8 py-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ icon: Icon, title, value, href, tone }) => {
              const body = (
                <>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md ${tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-bold text-ink-muted">{title}</span>
                    <span className="block truncate font-extrabold text-ink">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={title}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition-shadow hover:shadow-lift"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="rounded-xl bg-peach-soft p-5">
            <Gift className="h-6 w-6 text-peach" />
            <p className="mt-2 font-extrabold text-ink">Planning return gifts or a team order?</p>
            <p className="mt-1 text-sm text-ink-muted">
              We do custom bundles for birthdays, classrooms and offices from 25 pieces, with special pricing and personalised
              packaging. Pick "Bulk / return-gift order" in the form.
            </p>
          </div>

          <Link
            to="/faq"
            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card hover:shadow-lift"
          >
            <MessageCircleQuestion className="h-6 w-6 shrink-0 text-brand" />
            <span>
              <span className="block font-extrabold text-ink">Looking for a quick answer?</span>
              <span className="block text-sm text-ink-muted">Browse our FAQs on delivery, returns and coupons</span>
            </span>
          </Link>
        </div>

        <Card>
          <h2 className="text-2xl font-semibold text-ink">Send us a message</h2>
          <p className="mt-1 text-sm text-ink-muted">We usually reply within a few hours on working days.</p>
          <Formik<ContactValues>
            initialValues={{ name: user?.name ?? "", email: user?.email ?? "", topic: "", orderId: "", message: "" }}
            validationSchema={contactSchema}
            onSubmit={submit}
          >
            {({ values, isSubmitting }) => (
              <Form noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                <TextField name="name" label="Your name" autoComplete="name" icon={<UserRound className="h-4 w-4" />} required />
                <TextField
                  name="email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  icon={<Mail className="h-4 w-4" />}
                  required
                />
                <SelectField name="topic" label="Topic" options={TOPICS} placeholder="What's it about?" required />
                <TextField name="orderId" label="Order ID" placeholder="Optional, e.g. MN123456" />
                <TextField
                  name="message"
                  label="Message"
                  multiline
                  rows={5}
                  maxLength={1000}
                  placeholder="Tell us how we can help"
                  hint={`${1000 - (values.message?.length ?? 0)} characters left`}
                  className="sm:col-span-2"
                  required
                />
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" loading={isSubmitting} className="w-full sm:w-auto">
                    <Send className="h-4 w-4" /> Send message
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card>
      </div>
    </div>
  );
}
