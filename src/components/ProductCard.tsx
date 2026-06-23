"use client";

import Link from "next/link";
import { useI18n } from "@/components/LanguageProvider";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";
import type { Product } from "@/lib/types";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='100%25' height='100%25' fill='%2316161a'/><text x='50%25' y='50%25' fill='%238a8a92' font-family='sans-serif' font-size='20' text-anchor='middle' dominant-baseline='middle'>No image</text></svg>";

export default function ProductCard({ product }: { product: Product }) {
  const { locale, t } = useI18n();
  const cover = product.images[0] || FALLBACK_IMG;
  const onSale =
    typeof product.oldPrice === "number" && product.oldPrice > product.price;
  const soldOut = product.stock <= 0;
  const discount = onSale
    ? Math.round((1 - product.price / (product.oldPrice as number)) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-card transition-all duration-300 hover:-translate-y-1 hover:border-volt/40 hover:shadow-card"
    >
      <div className="relative aspect-square overflow-hidden bg-ink-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            soldOut ? "opacity-50 grayscale" : ""
          }`}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
          }}
        />

        {/* badges */}
        <div className="absolute start-3 top-3 flex flex-col gap-1.5">
          {onSale && (
            <span className="rounded-full bg-volt px-2.5 py-1 text-[11px] font-bold text-ink">
              -{discount}%
            </span>
          )}
        </div>
        {soldOut && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="rounded-full border border-bone/30 bg-ink/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-bone backdrop-blur">
              {t.common.soldOut}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
          {categoryLabel(product.category, locale)}
        </span>
        <h3 className="line-clamp-1 text-sm font-semibold text-bone transition group-hover:text-volt">
          {product.name}
        </h3>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-base font-bold text-bone">
            {formatPrice(product.price, locale)}
          </span>
          {onSale && (
            <span className="text-xs text-muted line-through">
              {formatPrice(product.oldPrice as number, locale)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
