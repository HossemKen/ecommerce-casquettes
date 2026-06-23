"use client";

import Link from "next/link";
import { useI18n } from "@/components/LanguageProvider";
import { CATEGORIES } from "@/lib/categories";

export default function CategoryStrip() {
  const { locale, t } = useI18n();

  return (
    <section className="container-x py-14">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <h2 className="display text-4xl text-bone sm:text-5xl">
            {t.home.categories}
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${c.id}`}
            className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-ink-line bg-ink-card py-7 transition-all duration-300 hover:-translate-y-1 hover:border-volt/50 hover:bg-ink-soft"
          >
            <span className="text-3xl transition-transform duration-300 group-hover:scale-125">
              {c.emoji}
            </span>
            <span className="text-sm font-semibold text-bone group-hover:text-volt">
              {c.label[locale]}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
