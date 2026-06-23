import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import PerksStrip from "@/components/PerksStrip";
import CategoryStrip from "@/components/CategoryStrip";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import SetupNotice from "@/components/SetupNotice";
import { getFeaturedProducts, getNewProducts } from "@/lib/products";
import { isDbConfigured } from "@/lib/mongodb";
import { getI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { t } = await getI18n();
  const [featured, newProducts] = await Promise.all([
    getFeaturedProducts(8),
    getNewProducts(8),
  ]);

  const hasAny = featured.length > 0 || newProducts.length > 0;

  return (
    <>
      <Hero />
      <Marquee />

      {!isDbConfigured() && <SetupNotice />}

      <div className="pt-12">
        <PerksStrip />
      </div>

      {featured.length > 0 && (
        <section id="featured" className="container-x scroll-mt-20 py-14">
          <Reveal>
            <SectionHeading
              subtitle={t.home.featuredSub}
              title={t.home.featured}
              viewAllHref="/products"
              viewAllLabel={t.common.viewAll}
            />
          </Reveal>
          <Reveal delay={80}>
            <ProductGrid products={featured} />
          </Reveal>
        </section>
      )}

      <CategoryStrip />

      {newProducts.length > 0 && (
        <section className="container-x py-14">
          <Reveal>
            <SectionHeading
              subtitle={t.home.newDropsSub}
              title={t.home.newDrops}
              viewAllHref="/products"
              viewAllLabel={t.common.viewAll}
            />
          </Reveal>
          <Reveal delay={80}>
            <ProductGrid products={newProducts} />
          </Reveal>
        </section>
      )}

      {!hasAny && isDbConfigured() && (
        <section className="container-x py-24 text-center">
          <p className="display text-5xl text-ink-line">EMPTY SHELF</p>
          <p className="mx-auto mt-4 max-w-sm text-muted">{t.shop.empty}</p>
          <Link href="/admin" className="btn-volt mt-6">
            {t.nav.admin}
          </Link>
        </section>
      )}
    </>
  );
}
