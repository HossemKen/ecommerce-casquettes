import type { Metadata, Viewport } from "next";
import { Anton, Inter, Tajawal } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CartProvider } from "@/components/CartProvider";
import { getLocale } from "@/lib/i18n/server";
import { dirFor } from "@/lib/i18n/config";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const tajawal = Tajawal({
  weight: ["400", "500", "700", "800"],
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TOPCAP — Premium Caps | Casquettes Premium",
  description:
    "Premium snapbacks, truckers & dad hats. Cash on delivery across all 58 wilayas of Algeria.",
  keywords: ["casquettes", "caps", "snapback", "algerie", "قبعات"],
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const dir = dirFor(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${anton.variable} ${inter.variable} ${tajawal.variable} ${
        locale === "ar" ? "font-ar" : ""
      }`}
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider initialLocale={locale}>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
