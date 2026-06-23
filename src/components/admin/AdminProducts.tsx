"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/LanguageProvider";
import ProductForm from "@/components/admin/ProductForm";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";
import { deleteProductAction } from "@/actions/admin";
import type { Product } from "@/lib/types";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='100%25' height='100%25' fill='%2316161a'/></svg>";

export default function AdminProducts({ products }: { products: Product[] }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (p: Product) => {
    setEditing(p);
    setFormOpen(true);
  };
  const closeForm = () => setFormOpen(false);
  const onSaved = () => {
    setFormOpen(false);
    router.refresh();
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`${t.admin.confirmDelete}\n\n${p.name}`)) return;
    setDeletingId(p._id);
    await deleteProductAction(p._id);
    setDeletingId(null);
    router.refresh();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="display text-4xl text-bone">{t.admin.products}</h1>
        <button onClick={openNew} className="btn-volt">
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          {t.admin.addProduct}
        </button>
      </div>

      {products.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="display text-4xl text-ink-line">🧢</p>
          <p className="mt-4 text-muted">{t.admin.noProducts}</p>
          <button onClick={openNew} className="btn-volt mt-6">
            {t.admin.addProduct}
          </button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-line text-xs uppercase tracking-wider text-muted">
                  <th className="p-4 text-start font-semibold">{t.admin.name}</th>
                  <th className="hidden p-4 text-start font-semibold md:table-cell">{t.admin.category}</th>
                  <th className="p-4 text-start font-semibold">{t.admin.price}</th>
                  <th className="hidden p-4 text-start font-semibold sm:table-cell">{t.admin.stock}</th>
                  <th className="p-4 text-end font-semibold">{t.admin.actionsCol}</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="border-b border-ink-line/60 last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-ink-line bg-ink-soft">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.images[0] || FALLBACK_IMG}
                            alt={p.name}
                            className="h-full w-full object-cover"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG; }}
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="line-clamp-1 font-semibold text-bone">{p.name}</p>
                          <div className="flex items-center gap-1.5">
                            {p.featured && (
                              <span className="text-[10px] font-bold uppercase text-volt">★ {t.admin.featured}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden p-4 text-muted md:table-cell">
                      {categoryLabel(p.category, locale)}
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-bone">{formatPrice(p.price, locale)}</span>
                    </td>
                    <td className="hidden p-4 sm:table-cell">
                      <span className={p.stock <= 0 ? "text-red-400" : "text-bone"}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`/products/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid h-9 w-9 place-items-center rounded-lg border border-ink-line text-muted hover:border-volt hover:text-volt"
                          title={t.admin.preview}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" /></svg>
                        </a>
                        <button
                          onClick={() => openEdit(p)}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-ink-line text-muted hover:border-volt hover:text-volt"
                          title={t.admin.edit}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 20h4L18 10l-4-4L4 16v4zM14 6l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                        </button>
                        <button
                          onClick={() => handleDelete(p)}
                          disabled={deletingId === p._id}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-ink-line text-muted hover:border-red-500/50 hover:text-red-400 disabled:opacity-40"
                          title={t.admin.delete}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5h6v2M6 7l1 13h10l1-13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {formOpen && (
        <ProductForm product={editing} onClose={closeForm} onSaved={onSaved} />
      )}
    </div>
  );
}
