import { cookies } from "next/headers";
import type { Locale } from "@/lib/types";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

// Read the active locale from the cookie inside server components.
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function getI18n(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale) };
}
