"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "@/components/LanguageProvider";
import { CATEGORIES } from "@/lib/categories";

export default function ShopControls() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const category = params.get("category") || "all";
  const sort = params.get("sort") || "new";
  const [search, setSearch] = useState(params.get("search") || "");

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (!value || value === "all" || value === "") next.delete(key);
      else next.set(key, value);
      startTransition(() => {
        router.replace(`${pathname}?${next.toString()}`, { scroll: false });
      });
    },
    [params, pathname, router]
  );

  // debounce the search input → URL
  useEffect(() => {
    const id = setTimeout(() => {
      if ((params.get("search") || "") !== search) {
        setParam("search", search);
      }
    }, 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <div className="mb-8 space-y-4">
      {/* search + sort */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <svg
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.shop.searchPlaceholder}
            className="input ps-11"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setParam("sort", e.target.value)}
          className="input sm:w-56"
        >
          <option value="new">{t.shop.sortNew}</option>
          <option value="price-asc">{t.shop.sortPriceAsc}</option>
          <option value="price-desc">{t.shop.sortPriceDesc}</option>
        </select>
      </div>

      {/* category pills */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <button
          onClick={() => setParam("category", "all")}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
            category === "all"
              ? "border-volt bg-volt text-ink"
              : "border-ink-line text-muted hover:border-volt hover:text-bone"
          }`}
        >
          {t.shop.all}
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setParam("category", c.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
              category === c.id
                ? "border-volt bg-volt text-ink"
                : "border-ink-line text-muted hover:border-volt hover:text-bone"
            }`}
          >
            <span className="me-1">{c.emoji}</span>
            {c.label[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}
