import { Home, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { COLLECTIONS } from "@/constants/store";

export default function NotFound() {
  return (
    <div className="container-app py-12">
      <section className="dotted-bg relative overflow-hidden rounded-2xl bg-lilac-soft px-6 py-14 text-center sm:py-20">
        <p aria-hidden className="font-display text-[96px] font-semibold leading-none text-lilac sm:text-[140px]">
          4
          <span className="sticker mx-1 inline-grid h-[0.8em] w-[0.8em] place-items-center rounded-[28%] bg-brand align-middle text-[0.45em] text-white shadow-clay [--tilt:-8deg]">
            ?
          </span>
          4
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">Oops, this page wandered off</h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-muted">
          Like a keychain that slipped off your bag. Let's get you back to the cute stuff.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" size="lg">
            <Home className="h-5 w-5" /> Back home
          </Button>
          <Button to="/shop" size="lg" variant="outline">
            <Search className="h-5 w-5" /> Browse the shop
          </Button>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {COLLECTIONS.map((collection) => (
            <li key={collection.id}>
              <Link
                to={`/shop?collection=${collection.id}`}
                className="inline-flex min-h-[40px] items-center rounded-full bg-surface px-4 text-sm font-extrabold text-ink shadow-card hover:text-brand"
              >
                {collection.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
