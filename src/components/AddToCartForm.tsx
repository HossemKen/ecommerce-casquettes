"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { useI18n } from "@/components/LanguageProvider";
import type { Product } from "@/lib/types";

export default function AddToCartForm({ product }: { product: Product }) {
  const { t } = useI18n();
  const { addItem } = useCart();

  const hasSizes = product.sizes.length > 0;
  const hasColors = product.colors.length > 0;
  const soldOut = product.stock <= 0;

  const [size, setSize] = useState<string>(hasSizes ? "" : t.common.oneSize);
  const [color, setColor] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdd = () => {
    setError(null);
    if (hasSizes && !size) {
      setError(t.product.chooseSize);
      return;
    }
    if (hasColors && !color) {
      setError(t.product.chooseColor);
      return;
    }
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      qty,
      size: hasSizes ? size : undefined,
      color: hasColors ? color : undefined,
      stock: product.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="space-y-6">
      {/* sizes */}
      {hasSizes && (
        <div>
          <p className="label">{t.common.size}</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`min-w-12 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  size === s
                    ? "border-volt bg-volt text-ink"
                    : "border-ink-line text-bone hover:border-volt"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* colors */}
      {hasColors && (
        <div>
          <p className="label">{t.common.color}</p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  color === c
                    ? "border-volt bg-volt text-ink"
                    : "border-ink-line text-bone hover:border-volt"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* quantity */}
      <div>
        <p className="label">{t.common.quantity}</p>
        <div className="inline-flex items-center gap-1 rounded-xl border border-ink-line bg-ink-soft p-1">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid h-9 w-9 place-items-center rounded-lg text-bone transition hover:bg-ink-card disabled:opacity-40"
            disabled={qty <= 1}
            aria-label="-"
          >
            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <span className="w-10 text-center text-base font-bold text-bone">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
            className="grid h-9 w-9 place-items-center rounded-lg text-bone transition hover:bg-ink-card disabled:opacity-40"
            disabled={qty >= (product.stock || 99)}
            aria-label="+"
          >
            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>

      {error && <p className="text-sm font-medium text-red-400">{error}</p>}

      {/* actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={handleAdd}
          disabled={soldOut}
          className="btn-volt flex-1 text-base"
        >
          {soldOut ? (
            t.common.soldOut
          ) : added ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.product.addedToCart}
            </>
          ) : (
            t.common.addToCart
          )}
        </button>
        <Link href="/cart" className="btn-outline text-base">
          {t.nav.cart}
        </Link>
      </div>
    </div>
  );
}
