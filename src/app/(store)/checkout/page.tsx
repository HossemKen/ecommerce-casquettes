"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { useI18n } from "@/components/LanguageProvider";
import { formatPrice } from "@/lib/format";
import { WILAYAS, shippingFor } from "@/lib/wilayas";
import { createOrderAction } from "@/actions/orders";

export default function CheckoutPage() {
  const { t, locale } = useI18n();
  const { lines, isLoaded, subtotal, clear } = useCart();
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const shipping = wilaya ? shippingFor(wilaya) : 0;
  const total = subtotal + shipping;

  const wilayaOptions = useMemo(
    () =>
      WILAYAS.map((w) => ({
        code: w.code,
        label: `${w.code} — ${locale === "ar" ? w.ar : w.fr}`,
        price: w.price,
      })),
    [locale]
  );

  if (isLoaded && lines.length === 0 && !submitting) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="display text-4xl text-bone">{t.checkout.emptyCart}</h1>
        <Link href="/products" className="btn-volt mt-6">
          {t.common.backToShop}
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setError(null);

    if (!name.trim() || !phone.trim() || !wilaya || !address.trim()) {
      setError(t.checkout.required);
      return;
    }

    setSubmitting(true);
    const result = await createOrderAction({
      customer: { name, phone, wilaya, address, notes },
      items: lines.map((l) => ({
        productId: l.productId,
        size: l.size,
        color: l.color,
        qty: l.qty,
      })),
    });

    if (result.ok && result.orderNumber) {
      clear();
      router.push(`/order/${result.orderNumber}`);
    } else {
      setSubmitting(false);
      setError(t.checkout.errorGeneric);
    }
  };

  const invalid = (val: string) => touched && !val.trim();

  return (
    <div className="container-x py-10 md:py-14">
      <h1 className="display mb-8 text-5xl text-bone sm:text-6xl">
        {t.checkout.title}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid gap-8 lg:grid-cols-[1fr_380px]"
      >
        {/* form fields */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-bone">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-volt text-sm text-ink">1</span>
              {t.checkout.contact}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">{t.checkout.fullName}</label>
                <input
                  className={`input ${invalid(name) ? "border-red-500/60" : ""}`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.checkout.fullName}
                />
              </div>

              <div>
                <label className="label">{t.checkout.phone}</label>
                <input
                  className={`input ${invalid(phone) ? "border-red-500/60" : ""}`}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0555 00 00 00"
                  inputMode="tel"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="label">{t.checkout.wilaya}</label>
                <select
                  className={`input ${touched && !wilaya ? "border-red-500/60" : ""}`}
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                >
                  <option value="">{t.checkout.selectWilaya}</option>
                  {wilayaOptions.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="label">{t.checkout.address}</label>
                <input
                  className={`input ${invalid(address) ? "border-red-500/60" : ""}`}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.checkout.address}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label">{t.checkout.notes}</label>
                <textarea
                  className="input min-h-20 resize-y"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.checkout.notesPlaceholder}
                />
              </div>
            </div>
          </div>

          {/* payment method */}
          <div className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-bone">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-volt text-sm text-ink">2</span>
              {t.checkout.deliveryMethod}
            </h2>
            <div className="flex items-start gap-3 rounded-xl border border-volt/40 bg-volt/5 p-4">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-volt text-ink">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 7h13v8H3V7zm13 3h3l2 3v2h-5v-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-bone">{t.checkout.cod}</p>
                <p className="mt-0.5 text-sm text-muted">{t.checkout.codNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* summary */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="card p-6">
            <h2 className="display text-2xl text-bone">{t.checkout.summary}</h2>

            <div className="mt-5 max-h-64 space-y-3 overflow-y-auto pe-1">
              {lines.map((l, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink-soft text-xs font-bold text-volt">
                    {l.qty}
                  </span>
                  <span className="line-clamp-1 flex-1 text-bone">{l.name}</span>
                  <span className="font-semibold text-bone">
                    {formatPrice(l.price * l.qty, locale)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-ink-line pt-5 text-sm">
              <div className="flex justify-between text-muted">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-bone">
                  {formatPrice(subtotal, locale)}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>{t.cart.shipping}</span>
                <span className="font-semibold text-bone">
                  {wilaya ? formatPrice(shipping, locale) : t.cart.shippingAtCheckout}
                </span>
              </div>
              <div className="flex justify-between border-t border-ink-line pt-3 text-base">
                <span className="font-bold text-bone">{t.cart.total}</span>
                <span className="font-bold text-volt">
                  {formatPrice(total, locale)}
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-volt mt-6 w-full text-base"
            >
              {submitting ? t.checkout.placing : t.checkout.placeOrder}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
