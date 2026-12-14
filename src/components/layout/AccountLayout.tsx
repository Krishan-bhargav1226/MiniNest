import { Heart, KeyRound, LayoutDashboard, LogOut, MapPin, Package, UserRound } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { cn, initials } from "@/lib/utils";

const ACCOUNT_NAV = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/orders", label: "My orders", icon: Package },
  { to: "/wishlist", label: "Wishlist", icon: Heart },
  { to: "/address", label: "Addresses", icon: MapPin },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/change-password", label: "Password", icon: KeyRound },
] as const;

/** Sidebar shell for signed-in account pages. Pages render their own PageHeader-free content. */
export function AccountLayout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    showToast("Signed out. See you soon!", "info");
    navigate("/");
  };

  return (
    <div className="container-app grid gap-6 py-6 lg:grid-cols-[260px_1fr] lg:gap-8 lg:py-10">
      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="flex items-center gap-3 rounded-xl bg-brand-soft p-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-semibold text-white">
            {initials(user?.name ?? "M")}
          </span>
          <div className="min-w-0">
            <p className="truncate font-extrabold text-ink">{user?.name}</p>
            <p className="truncate text-[13px] text-ink-muted">{user?.email}</p>
          </div>
        </div>
        <nav aria-label="Account" className="no-scrollbar mt-3 flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {ACCOUNT_NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-extrabold transition-colors duration-base lg:rounded-md",
                  isActive ? "bg-ink text-white" : "bg-surface text-ink-muted hover:bg-ink/5 hover:text-ink lg:bg-transparent",
                )
              }
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={signOut}
            className="flex shrink-0 cursor-pointer items-center gap-3 rounded-full bg-surface px-4 py-2.5 text-sm font-extrabold text-danger hover:bg-danger/10 lg:rounded-md lg:bg-transparent"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Sign out
          </button>
        </nav>
      </aside>
      <section className="min-w-0">
        <Outlet />
      </section>
    </div>
  );
}
