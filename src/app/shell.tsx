import { Component, Suspense, useEffect, type ErrorInfo, type ReactNode } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { BrandMark } from "@/components/BrandLogo";
import { useAuth } from "@/context/AuthContext";

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("MiniNest crashed", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="grid min-h-screen place-items-center bg-page p-6 text-center">
        <div className="max-w-sm">
          <BrandMark className="mx-auto h-14 w-14" />
          <h1 className="mt-5 text-2xl font-semibold text-ink">Oops, something broke</h1>
          <p className="mt-2 text-ink-muted">{this.state.error.message || "Please refresh the page."}</p>
          <button
            type="button"
            onClick={() => window.location.assign("/")}
            className="mt-6 cursor-pointer rounded-full bg-brand px-6 py-3 font-extrabold text-white"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status" aria-label="Loading">
      <BrandMark className="h-12 w-12 animate-pulse" />
    </div>
  );
}

export function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

/** Signed-in only. Remembers where the shopper was headed. */
export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return <Outlet />;
}

/** Signed-out only (login, register…). */
export function GuestRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  if (isAuthenticated) return <Navigate to={from ?? "/dashboard"} replace />;
  return <Outlet />;
}
