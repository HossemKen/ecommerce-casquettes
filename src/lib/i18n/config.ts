import type { Locale } from "@/lib/types";

export const LOCALES: Locale[] = ["ar", "fr", "en"];
export const DEFAULT_LOCALE: Locale = "fr";
export const LOCALE_COOKIE = "locale";

export const LOCALE_META: Record<
  Locale,
  { label: string; dir: "rtl" | "ltr"; flag: string }
> = {
  ar: { label: "العربية", dir: "rtl", flag: "🇩🇿" },
  fr: { label: "Français", dir: "ltr", flag: "🇫🇷" },
  en: { label: "English", dir: "ltr", flag: "🇬🇧" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "ar" || value === "fr" || value === "en";
}

export function dirFor(locale: Locale): "rtl" | "ltr" {
  return LOCALE_META[locale].dir;
}
