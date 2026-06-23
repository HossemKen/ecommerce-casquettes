"use client";

import { useState } from "react";
import { useI18n } from "@/components/LanguageProvider";
import { CATEGORIES } from "@/lib/categories";
import { saveProductAction } from "@/actions/admin";
import type { Product } from "@/lib/types";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='100%25' height='100%25' fill='%2316161a'/></svg>";

export default function ProductForm({
  product,
  onClose,
  onSaved,
}: {
  product?: Product | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const editing = Boolean(product);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [category, setCategory] = useState(product?.category ?? "snapback");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [oldPrice, setOldPrice] = useState(
    product?.oldPrice ? String(product.oldPrice) : ""
  );
  const [stock, setStock] = useState(product ? String(product.stock) : "10");
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [images, setImages] = useState<string[]>(
    product?.images.length ? product.images : [""]
  );
  const [colorsText, setColorsText] = useState(
    product?.colors.join(", ") ?? ""
  );
  const [sizesText, setSizesText] = useState(product?.sizes.join(", ") ?? "");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setImageAt = (i: number, val: string) =>
    setImages((prev) => prev.map((x, idx) => (idx === i ? val : x)));
  const addImage = () => setImages((prev) => [...prev, ""]);
  const removeImage = (i: number) =>
    setImages((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError(t.admin.name + " ?");
      return;
    }
    const cleanImages = images.map((s) => s.trim()).filter(Boolean);
    if (cleanImages.length === 0) {
      setError(t.admin.imagesHint);
      return;
    }

    setSaving(true);
    const res = await saveProductAction({
      id: product?._id,
      name,
      slug,
      description,
      category,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : null,
      stock: Number(stock),
      featured,
      images: cleanImages,
      colors: colorsText.split(",").map((s) => s.trim()).filter(Boolean),
      sizes: sizesText.split(",").map((s) => s.trim()).filter(Boolean),
    });

    if (res.ok) {
      onSaved();
    } else {
      setSaving(false);
      setError(res.error || "error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-3xl animate-scale-in rounded-2xl border border-ink-line bg-ink-card shadow-card">
        {/* header */}
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl border-b border-ink-line bg-ink-card px-6 py-4">
          <h2 className="display text-2xl text-bone">
            {editing ? t.admin.editProduct : t.admin.newProduct}
          </h2>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-ink-soft hover:text-bone"
          >
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label">{t.admin.name}</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div>
              <label className="label">{t.admin.category}</label>
              <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.label.fr} / {c.label.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">{t.admin.slug}</label>
              <input className="input" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={t.admin.slugHint} />
            </div>

            <div>
              <label className="label">{t.admin.price}</label>
              <input className="input" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
            </div>

            <div>
              <label className="label">{t.admin.oldPrice}</label>
              <input className="input" type="number" min="0" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} />
            </div>

            <div>
              <label className="label">{t.admin.stock}</label>
              <input className="input" type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} />
            </div>

            <div className="flex items-end">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-line bg-ink-soft px-4 py-3">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#ccff00]"
                />
                <span className="text-sm font-medium text-bone">{t.admin.featured}</span>
              </label>
            </div>
          </div>

          {/* images */}
          <div>
            <label className="label">{t.admin.images}</label>
            <p className="mb-2 text-xs text-muted">{t.admin.imagesHint}</p>
            <div className="space-y-2">
              {images.map((img, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-ink-line bg-ink-soft">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.trim() || FALLBACK_IMG}
                      alt=""
                      className="h-full w-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG; }}
                    />
                  </span>
                  <input
                    className="input flex-1"
                    value={img}
                    onChange={(e) => setImageAt(i, e.target.value)}
                    placeholder={t.admin.imageUrl}
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink-line text-muted hover:border-red-500/50 hover:text-red-400"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={addImage} className="btn-ghost mt-2 px-0 text-volt">
              + {t.admin.addImage}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">{t.admin.colors}</label>
              <input className="input" value={colorsText} onChange={(e) => setColorsText(e.target.value)} placeholder={t.admin.colorsHint} />
            </div>
            <div>
              <label className="label">{t.admin.sizes}</label>
              <input className="input" value={sizesText} onChange={(e) => setSizesText(e.target.value)} placeholder={t.admin.sizesHint} />
            </div>
          </div>

          <div>
            <label className="label">{t.admin.description}</label>
            <textarea className="input min-h-28 resize-y" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-ink-line pt-5">
            <button type="button" onClick={onClose} className="btn-outline">
              {t.admin.cancel}
            </button>
            <button type="submit" disabled={saving} className="btn-volt">
              {saving ? t.admin.saving : t.admin.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
