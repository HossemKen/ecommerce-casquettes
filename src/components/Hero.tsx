"use client";

import Link from "next/link";
import { useI18n } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-32 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-volt/10 blur-[120px]" />

      <div className="container-x relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        {/* Copy */}
        <div className="relative z-10">
          <span className="chip mb-5 border-volt/30 text-volt">
            <span className="me-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
            {t.home.heroKicker}
          </span>
          <h1 className="display text-6xl text-bone sm:text-7xl lg:text-8xl">
            {t.home.heroTitleA}
            <br />
            <span className="text-volt">{t.home.heroTitleB}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            {t.home.heroSub}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn-volt text-base">
              {t.home.shopNow}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="rtl:rotate-180">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="#featured" className="btn-outline text-base">
              {t.home.featured}
            </Link>
          </div>
        </div>

        {/* Visual */}
        <div className="relative z-10">
          <div className="relative mx-auto aspect-square max-w-md">
            <div className="absolute inset-0 rotate-6 rounded-[2rem] border border-ink-line bg-ink-card" />
            <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[2rem] border border-ink-line bg-ink-soft shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://loremflickr.com/700/700/baseball,cap,streetwear?lock=7"
                alt="Featured cap"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -end-5 rotate-3 rounded-2xl bg-volt px-5 py-3 text-ink shadow-volt">
              <p className="display text-2xl leading-none">58</p>
              <p className="text-[11px] font-semibold uppercase tracking-wider">
                {t.home.perk2Sub}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
