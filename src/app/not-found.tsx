"use client";

import Link from "next/link";
import { useI18n } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="display text-[8rem] leading-none text-volt">404</p>
        <p className="mt-2 text-lg font-semibold text-bone">
          {t.product.notFound}
        </p>
        <Link href="/" className="btn-volt mt-6">
          {t.nav.home}
        </Link>
      </div>
    </div>
  );
}
