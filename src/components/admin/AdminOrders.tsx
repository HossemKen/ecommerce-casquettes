"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/LanguageProvider";
import { formatPrice } from "@/lib/format";
import { wilayaName } from "@/lib/wilayas";
import { STATUS_STYLE } from "@/lib/status";
import { setOrderStatusAction } from "@/actions/admin";
import type { Order, OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminOrders({ orders }: { orders: Order[] }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const dateLocale = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-GB";

  const changeStatus = async (id: string, status: OrderStatus) => {
    setUpdating(id);
    await setOrderStatusAction(id, status);
    setUpdating(null);
    router.refresh();
  };

  return (
    <div>
      <h1 className="display mb-6 text-4xl text-bone">{t.admin.orders}</h1>

      {orders.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="display text-4xl text-ink-line">📦</p>
          <p className="mt-4 text-muted">{t.admin.noOrders}</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-line text-xs uppercase tracking-wider text-muted">
                  <th className="p-4 text-start font-semibold">{t.admin.orderCol}</th>
                  <th className="p-4 text-start font-semibold">{t.admin.customerCol}</th>
                  <th className="hidden p-4 text-start font-semibold lg:table-cell">{t.admin.wilayaCol}</th>
                  <th className="hidden p-4 text-start font-semibold sm:table-cell">{t.admin.dateCol}</th>
                  <th className="p-4 text-start font-semibold">{t.admin.totalCol}</th>
                  <th className="p-4 text-start font-semibold">{t.admin.statusCol}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => {
                  const isOpen = expanded === o._id;
                  return (
                    <Fragment key={o._id}>
                      <tr
                        onClick={() => setExpanded(isOpen ? null : o._id)}
                        className="cursor-pointer border-b border-ink-line/60 transition hover:bg-ink-soft/50 last:border-0"
                      >
                        <td className="p-4 font-mono text-xs font-bold text-volt">
                          {o.orderNumber}
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-bone">{o.customer.name}</p>
                          <p dir="ltr" className="text-xs text-muted ltr:text-left rtl:text-right">{o.customer.phone}</p>
                        </td>
                        <td className="hidden p-4 text-muted lg:table-cell">
                          {wilayaName(o.customer.wilaya, locale === "ar" ? "ar" : "fr")}
                        </td>
                        <td className="hidden p-4 text-xs text-muted sm:table-cell">
                          {new Date(o.createdAt).toLocaleDateString(dateLocale)}
                        </td>
                        <td className="p-4 font-bold text-bone">
                          {formatPrice(o.total, locale)}
                        </td>
                        <td className="p-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={o.status}
                            disabled={updating === o._id}
                            onChange={(e) => changeStatus(o._id, e.target.value as OrderStatus)}
                            className={`rounded-lg border bg-transparent px-2.5 py-1.5 text-xs font-semibold outline-none ${STATUS_STYLE[o.status]}`}
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s} className="bg-ink text-bone">
                                {t.status[s]}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>

                      {isOpen && (
                        <tr className="border-b border-ink-line/60 bg-ink-soft/30">
                          <td colSpan={6} className="p-4">
                            <div className="grid gap-6 sm:grid-cols-2">
                              <div>
                                <p className="label">{t.admin.items}</p>
                                <div className="space-y-2">
                                  {o.items.map((it, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm">
                                      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink text-xs font-bold text-volt">
                                        {it.qty}
                                      </span>
                                      <span className="flex-1 text-bone">
                                        {it.name}
                                        {(it.size || it.color) && (
                                          <span className="ms-1 text-xs text-muted">
                                            ({[it.size, it.color].filter(Boolean).join(", ")})
                                          </span>
                                        )}
                                      </span>
                                      <span className="text-muted">{formatPrice(it.price * it.qty, locale)}</span>
                                    </div>
                                  ))}
                                </div>
                                <div className="mt-3 space-y-1 border-t border-ink-line pt-3 text-sm">
                                  <div className="flex justify-between text-muted"><span>{t.cart.subtotal}</span><span>{formatPrice(o.subtotal, locale)}</span></div>
                                  <div className="flex justify-between text-muted"><span>{t.cart.shipping}</span><span>{formatPrice(o.shipping, locale)}</span></div>
                                  <div className="flex justify-between font-bold text-bone"><span>{t.cart.total}</span><span className="text-volt">{formatPrice(o.total, locale)}</span></div>
                                </div>
                              </div>
                              <div>
                                <p className="label">{t.order.customer}</p>
                                <div className="space-y-1 text-sm text-bone">
                                  <p className="font-semibold">{o.customer.name}</p>
                                  <p dir="ltr" className="text-muted ltr:text-left rtl:text-right">{o.customer.phone}</p>
                                  <p className="text-muted">
                                    {o.customer.address}, {wilayaName(o.customer.wilaya, locale === "ar" ? "ar" : "fr")} ({o.customer.wilaya})
                                  </p>
                                  {o.customer.notes && <p className="text-muted">“{o.customer.notes}”</p>}
                                </div>
                                <a
                                  href={`https://wa.me/${o.customer.phone.replace(/[^\d]/g, "")}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-outline mt-3 text-xs"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  WhatsApp
                                </a>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
