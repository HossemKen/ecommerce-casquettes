"use client";

import Link from "next/link";
import { useI18n } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useI18n();
  const phone = process.env.NEXT_PUBLIC_STORE_PHONE || "213600000000";
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink-line bg-ink-soft">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="display text-3xl text-bone">{t.common.brand}</span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {t.footer.about}
          </p>
        </div>

        <div>
          <h4 className="label">{t.footer.links}</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition hover:text-volt">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition hover:text-volt">
                {t.nav.shop}
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-volt">
                {t.nav.cart}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="label">{t.footer.contact}</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a
                href={`https://wa.me/${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-volt"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3c-.7.7-.9 1.7-.6 2.7a11 11 0 0 0 5 5.3c1.3.6 2.4.6 3.2.3.6-.2 1.4-.8 1.6-1.4.1-.4.1-.9 0-1z" />
                </svg>
                +{phone}
              </a>
            </li>
            <li>{t.footer.followUs}: @topcap</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>
            © {year} {t.common.brand}. {t.footer.rights}
          </p>
          <p className="opacity-70">{t.footer.builtFree}</p>
        </div>
      </div>
    </footer>
  );
}
