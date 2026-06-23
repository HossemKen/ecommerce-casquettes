"use client";

import Link from "next/link";

export default function SectionHeading({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel,
}: {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        {subtitle && (
          <span className="text-xs font-semibold uppercase tracking-widest text-volt">
            {subtitle}
          </span>
        )}
        <h2 className="display mt-1 text-4xl text-bone sm:text-5xl">{title}</h2>
      </div>
      {viewAllHref && viewAllLabel && (
        <Link
          href={viewAllHref}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-volt"
        >
          {viewAllLabel}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition group-hover:translate-x-0.5 rtl:rotate-180">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
    </div>
  );
}
