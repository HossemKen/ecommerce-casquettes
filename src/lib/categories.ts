import type { Locale } from "@/lib/types";

// Cap categories with trilingual labels. `id` is what's stored on products.
export interface Category {
  id: string;
  label: Record<Locale, string>;
  emoji: string;
}

export const CATEGORIES: Category[] = [
  { id: "snapback", emoji: "🧢", label: { ar: "سناباك", fr: "Snapback", en: "Snapback" } },
  { id: "trucker", emoji: "🚛", label: { ar: "تراكر", fr: "Trucker", en: "Trucker" } },
  { id: "dad", emoji: "👒", label: { ar: "داد هات", fr: "Dad hat", en: "Dad hat" } },
  { id: "fitted", emoji: "🎯", label: { ar: "فيتد", fr: "Fitted", en: "Fitted" } },
  { id: "beanie", emoji: "🧶", label: { ar: "بيني", fr: "Bonnet", en: "Beanie" } },
  { id: "bucket", emoji: "🪣", label: { ar: "باكت", fr: "Bob", en: "Bucket" } },
];

export function categoryLabel(id: string, locale: Locale): string {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label[locale] : id;
}
