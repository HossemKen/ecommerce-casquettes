"use client";

import { useI18n } from "@/components/LanguageProvider";

export default function Marquee() {
  const { t, locale } = useI18n();
  const items = t.home.marquee;
  const rtl = locale === "ar";
  // duplicate the list so the loop is seamless
  const row = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-ink bg-volt py-3">
      <div
        className={`flex w-max gap-8 ${rtl ? "animate-marquee-rtl" : "animate-marquee"}`}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-ink"
          >
            {item}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
              <path d="M12 2l2.5 7h7.5l-6 4.5 2.3 7-6.3-4.5-6.3 4.5 2.3-7-6-4.5h7.5z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
