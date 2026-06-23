import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByNumber } from "@/lib/orders";
import { getI18n } from "@/lib/i18n/server";
import { formatPrice } from "@/lib/format";
import { wilayaName } from "@/lib/wilayas";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const { t, locale } = await getI18n();
  const order = await getOrderByNumber(orderNumber);
  if (!order) notFound();

  return (
    <div className="container-x py-12 md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="mx-auto grid h-20 w-20 animate-scale-in place-items-center rounded-full bg-volt text-ink">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1 className="display mt-6 text-4xl text-bone sm:text-5xl">
            {t.order.confirmedTitle}
          </h1>
          <p className="mt-2 text-muted">{t.order.confirmedSub}</p>

          <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-2xl border border-volt/30 bg-volt/5 px-8 py-4">
            <span className="text-xs uppercase tracking-wider text-muted">
              {t.order.orderNumber}
            </span>
            <span className="display text-3xl text-volt">{order.orderNumber}</span>
          </div>

          <p className="mt-4 text-sm text-muted">{t.order.weWillCall}</p>
        </div>

        {/* details */}
        <div className="mt-10 card p-6">
          <h2 className="label">{t.order.summary}</h2>
          <div className="space-y-3">
            {order.items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink-soft text-xs font-bold text-volt">
                  {it.qty}
                </span>
                <div className="flex-1">
                  <span className="text-bone">{it.name}</span>
                  {(it.size || it.color) && (
                    <span className="ms-2 text-xs text-muted">
                      {[it.size, it.color].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </div>
                <span className="font-semibold text-bone">
                  {formatPrice(it.price * it.qty, locale)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2 border-t border-ink-line pt-5 text-sm">
            <div className="flex justify-between text-muted">
              <span>{t.cart.subtotal}</span>
              <span className="text-bone">{formatPrice(order.subtotal, locale)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>{t.cart.shipping}</span>
              <span className="text-bone">{formatPrice(order.shipping, locale)}</span>
            </div>
            <div className="flex justify-between border-t border-ink-line pt-2 text-base">
              <span className="font-bold text-bone">{t.cart.total}</span>
              <span className="font-bold text-volt">{formatPrice(order.total, locale)}</span>
            </div>
          </div>
        </div>

        {/* customer */}
        <div className="mt-4 card p-6">
          <h2 className="label">{t.order.customer}</h2>
          <div className="space-y-1 text-sm text-bone">
            <p className="font-semibold">{order.customer.name}</p>
            <p dir="ltr" className="text-muted ltr:text-left rtl:text-right">{order.customer.phone}</p>
            <p className="text-muted">
              {order.customer.address}, {wilayaName(order.customer.wilaya, locale === "ar" ? "ar" : "fr")}
            </p>
            {order.customer.notes && (
              <p className="text-muted">“{order.customer.notes}”</p>
            )}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="label mb-0">{t.order.statusLabel}:</span>
            <span className="chip border-volt/30 text-volt">
              {t.status[order.status]}
            </span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/products" className="btn-outline">
            {t.order.keepShopping}
          </Link>
        </div>
      </div>
    </div>
  );
}
