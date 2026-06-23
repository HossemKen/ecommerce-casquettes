"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/LanguageProvider";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full border border-ink-line px-3 py-1.5 text-xs font-semibold text-bone transition hover:border-volt hover:text-volt"
        aria-label="Change language"
      >
        <span className="text-sm leading-none">{LOCALE_META[locale].flag}</span>
        <span className="hidden sm:inline">{LOCALE_META[locale].label}</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className={`transition ${open ? "rotate-180" : ""}`}>
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute end-0 z-50 mt-2 w-40 animate-scale-in overflow-hidden rounded-xl border border-ink-line bg-ink-card shadow-card">
          {LOCALES.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLocale(l);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-sm transition hover:bg-ink-soft ${
                l === locale ? "text-volt" : "text-bone"
              }`}
            >
              <span className="text-base leading-none">{LOCALE_META[l].flag}</span>
              <span>{LOCALE_META[l].label}</span>
              {l === locale && (
                <svg className="ms-auto" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
