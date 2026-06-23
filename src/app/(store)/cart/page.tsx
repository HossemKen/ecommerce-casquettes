"use client";

import Link from "next/link";
import { useCart, lineKey } from "@/components/CartProvider";
import { useI18n } from "@/components/LanguageProvider";
import { formatPrice } from "@/lib/format";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%25' height='100%25' fill='%2316161a'/></svg>";

export default function CartPage() {
  const { t, locale } = useI18n();
  const { lines, isLoaded, subtotal, setQty, removeItem } = useCart();

  if (!isLoaded) {
    return (
      <div className="container-x py-24 text-center text-muted">
        {t.common.loading}
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-ink-line text-muted">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M6 7h12l-1 12.5a1.5 1.5 0 0 1-1.5 1.4H8.5A1.5 1.5 0 0 1 7 19.5L6 7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M9 7a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        <h1 className="display mt-6 text-4xl text-bone">{t.cart.empty}</h1>
        <p className="mt-2 text-sm text-muted">{t.cart.emptyHint}</p>
        <Link href="/products" className="btn-volt mt-6">
          {t.common.backToShop}
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10 md:py-14">
      <h1 className="display mb-8 text-5xl text-bone sm:text-6xl">
        {t.cart.title}
      </h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* lines */}
        <div className="space-y-3">
          {lines.map((l) => {
            const key = lineKey(l);
            return (
              <div
                key={key}
                className="flex gap-4 rounded-2xl border border-ink-line bg-ink-card p-3"
              >
                <Link
                  href={`/products/${l.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-soft"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.image || FALLBACK_IMG}
                    alt={l.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
                    }}
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${l.slug}`}
                      className="font-semibold text-bone hover:text-volt"
                    >
                      {l.name}
                    </Link>
                    <button
                      onClick={() => removeItem(key)}
                      className="text-muted transition hover:text-red-400"
                      aria-label={t.cart.remove}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>

                  <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted">
                    {l.size && <span className="chip">{t.common.size}: {l.size}</span>}
                    {l.color && <span className="chip">{t.common.color}: {l.color}</span>}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="inline-flex items-center gap-1 rounded-lg border border-ink-line bg-ink-soft p-0.5">
                      <button
                        onClick={() => setQty(key, l.qty - 1)}
                        className="grid h-7 w-7 place-items-center rounded text-bone hover:bg-ink-card"
                        aria-label="-"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-bone">{l.qty}</span>
                      <button
                        onClick={() => setQty(key, l.qty + 1)}
                        className="grid h-7 w-7 place-items-center rounded text-bone hover:bg-ink-card"
                        aria-label="+"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                      </button>
                    </div>
                    <span className="font-bold text-bone">
                      {formatPrice(l.price * l.qty, locale)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-muted transition hover:text-volt"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="rtl:rotate-180">
              <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.cart.continue}
          </Link>
        </div>

        {/* summary */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="card p-6">
            <h2 className="display text-2xl text-bone">{t.cart.title}</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-muted">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-bone">
                  {formatPrice(subtotal, locale)}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>{t.cart.shipping}</span>
                <span>{t.cart.shippingAtCheckout}</span>
              </div>
              <div className="flex justify-between border-t border-ink-line pt-3 text-base">
                <span className="font-bold text-bone">{t.cart.total}</span>
                <span className="font-bold text-volt">
                  {formatPrice(subtotal, locale)}+
                </span>
              </div>
            </div>
            <Link href="/checkout" className="btn-volt mt-6 w-full text-base">
              {t.cart.checkout}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
