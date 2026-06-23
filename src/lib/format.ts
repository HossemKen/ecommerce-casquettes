import type { Locale } from "@/lib/types";

const CURRENCY: Record<Locale, string> = { ar: "دج", fr: "DA", en: "DA" };

// Format a DZD amount with thousands separators + localized currency suffix.
export function formatPrice(amount: number, locale: Locale = "fr"): string {
  const n = Math.round(amount);
  const grouped = n.toLocaleString(locale === "ar" ? "ar-DZ" : "fr-DZ");
  return `${grouped} ${CURRENCY[locale]}`;
}

export function slugify(input: string): string {
  return input
    .toString()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip latin diacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9؀-ۿ]+/g, "-") // keep latin, digits, arabic
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
