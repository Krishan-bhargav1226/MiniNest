import { useState, type FormEvent } from "react";
import { AtSign, Mail, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import {
  APP_NAME,
  FOOTER_LINKS,
  INSTAGRAM_HANDLE,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/constants/store";
import { useToast } from "@/context/ToastContext";

export function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      showToast("Enter a valid email to subscribe", "error");
      return;
    }
    setEmail("");
    showToast("You're on the list! Watch your inbox for cute drops.");
  };

  return (
    <footer className="mt-16 bg-shell pb-28 text-white/80 md:pb-0">
      <div className="container-app">
        <div className="relative -top-10 grid gap-6 rounded-2xl bg-brand p-6 text-white shadow-brand sm:p-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Join the MiniNest club</h2>
            <p className="mt-1.5 text-[15px] text-white/85">
              New drops, restock alerts and member-only coupons. No spam, only cute stuff.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex gap-2 rounded-full bg-white p-1.5">
            <label htmlFor="newsletter" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="min-w-0 flex-1 bg-transparent px-4 text-[15px] font-semibold text-ink outline-none placeholder:text-ink-faint"
            />
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-ink px-5 text-sm font-extrabold text-white hover:bg-ink/90"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </form>
        </div>

        <div className="grid gap-10 pb-10 pt-2 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <BrandLogo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Cute keychains, accessories and stationery picked to make everyday a little happier.
              Packed with love in India.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4 text-brand-ring" /> {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-brand-ring" /> {SUPPORT_PHONE}
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <AtSign className="h-4 w-4 text-brand-ring" /> Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-[13px] text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {APP_NAME}. Made with love for little joys.</p>
          <div className="flex items-center gap-2">
            {["UPI", "Visa", "Mastercard", "RuPay", "COD"].map((method) => (
              <span key={method} className="rounded-md bg-white/10 px-2 py-1 text-[11px] font-extrabold text-white/80">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
