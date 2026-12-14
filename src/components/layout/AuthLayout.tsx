import { ArrowLeft, Gift, Heart, Truck } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";

const perks = [
  { icon: Heart, text: "Save favourites to your wishlist" },
  { icon: Truck, text: "Track every order in one place" },
  { icon: Gift, text: "Members-only coupons & early drops" },
];

/** Split screen: pastel brand panel on the left, form on the right. */
export function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-[1fr_1.1fr]">
      <aside className="dotted-bg relative hidden overflow-hidden bg-brand-soft p-10 lg:flex lg:flex-col">
        <BrandLogo />
        <div className="my-auto max-w-md">
          <p className="eyebrow">Welcome to the nest</p>
          <h2 className="mt-3 text-[44px] font-semibold leading-[1.1] text-ink">
            Little things,
            <br />
            <span className="text-brand">big smiles.</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[15px] font-bold text-ink-muted">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-surface text-brand shadow-card">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="pointer-events-none absolute -bottom-10 right-8 flex gap-4" aria-hidden>
          <img
            src="https://images.pexels.com/photos/368736/pexels-photo-368736.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt=""
            className="sticker h-44 w-36 animate-float rounded-xl border-4 border-white object-cover shadow-lift [--tilt:-6deg]"
          />
          <img
            src="https://images.pexels.com/photos/6193937/pexels-photo-6193937.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt=""
            className="sticker mb-10 h-44 w-36 animate-float rounded-xl border-4 border-white object-cover shadow-lift [--tilt:5deg] [animation-delay:1.2s]"
          />
        </div>
      </aside>

      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-extrabold text-ink-muted hover:bg-ink/5 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Back to store
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
