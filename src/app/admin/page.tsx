import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { getDashboardStats } from "@/lib/orders";
import { getI18n } from "@/lib/i18n/server";
import { formatPrice } from "@/lib/format";
import { wilayaName } from "@/lib/wilayas";
import { STATUS_STYLE } from "@/lib/status";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const { t, locale } = await getI18n();
  const stats = await getDashboardStats();

  const cards = [
    {
      label: t.admin.totalProducts,
      value: stats.totalProducts.toString(),
      href: "/admin/products",
    },
    {
      label: t.admin.totalOrders,
      value: stats.totalOrders.toString(),
      href: "/admin/orders",
    },
    {
      label: t.admin.pendingOrders,
      value: stats.pendingOrders.toString(),
      href: "/admin/orders",
    },
    {
      label: t.admin.revenue,
      value: formatPrice(stats.revenue, locale),
      href: "/admin/orders",
    },
  ];

  return (
    <AdminShell>
      <h1 className="display text-4xl text-bone">{t.admin.dashboard}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="card p-5 transition hover:border-volt/40"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {c.label}
            </p>
            <p className="mt-2 display text-3xl text-bone">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-bone">{t.admin.recentOrders}</h2>
          <Link href="/admin/orders" className="text-sm font-semibold text-volt">
            {t.common.viewAll}
          </Link>
        </div>

        {stats.recentOrders.length === 0 ? (
          <div className="card p-10 text-center text-muted">{t.admin.noOrders}</div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-line text-start text-xs uppercase tracking-wider text-muted">
                    <th className="p-4 text-start font-semibold">{t.admin.orderCol}</th>
                    <th className="p-4 text-start font-semibold">{t.admin.customerCol}</th>
                    <th className="hidden p-4 text-start font-semibold sm:table-cell">{t.admin.wilayaCol}</th>
                    <th className="p-4 text-start font-semibold">{t.admin.totalCol}</th>
                    <th className="p-4 text-start font-semibold">{t.admin.statusCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((o) => (
                    <tr key={o._id} className="border-b border-ink-line/60 last:border-0">
                      <td className="p-4 font-mono text-xs font-bold text-volt">
                        {o.orderNumber}
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-bone">{o.customer.name}</p>
                        <p dir="ltr" className="text-xs text-muted">{o.customer.phone}</p>
                      </td>
                      <td className="hidden p-4 text-muted sm:table-cell">
                        {wilayaName(o.customer.wilaya, locale === "ar" ? "ar" : "fr")}
                      </td>
                      <td className="p-4 font-bold text-bone">
                        {formatPrice(o.total, locale)}
                      </td>
                      <td className="p-4">
                        <span className={`chip ${STATUS_STYLE[o.status]}`}>
                          {t.status[o.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
