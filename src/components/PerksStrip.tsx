"use client";

import { useI18n } from "@/components/LanguageProvider";

export default function PerksStrip() {
  const { t } = useI18n();

  const perks = [
    {
      title: t.home.perk1Title,
      sub: t.home.perk1Sub,
      icon: (
        <path d="M3 7h13v8H3V7zm13 3h3l2 3v2h-5v-5zM7 18a1.5 1.5 0 1 0 0 .01M18 18a1.5 1.5 0 1 0 0 .01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
    },
    {
      title: t.home.perk2Title,
      sub: t.home.perk2Sub,
      icon: (
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
      ),
    },
    {
      title: t.home.perk3Title,
      sub: t.home.perk3Sub,
      icon: (
        <path d="M12 3l8 4v5c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V7l8-4z M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
    },
  ];

  return (
    <section className="container-x">
      <div className="grid gap-3 rounded-2xl border border-ink-line bg-ink-card p-2 sm:grid-cols-3">
        {perks.map((p, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-xl p-5 transition hover:bg-ink-soft"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-volt/10 text-volt">
              <svg width="24" height="24" viewBox="0 0 24 24">
                {p.icon}
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold text-bone">{p.title}</p>
              <p className="text-xs text-muted">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
