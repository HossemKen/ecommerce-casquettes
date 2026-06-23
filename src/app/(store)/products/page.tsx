import { Suspense } from "react";
import ShopControls from "@/components/ShopControls";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/products";
import { getI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

type SP = { [key: string]: string | string[] | undefined };

function pick(sp: SP, key: string): string | undefined {
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const { t } = await getI18n();

  const category = pick(sp, "category");
  const search = pick(sp, "search");
  const sortRaw = pick(sp, "sort");
  const sort =
    sortRaw === "price-asc" || sortRaw === "price-desc" ? sortRaw : "new";

  const products = await getProducts({ category, search, sort });

  return (
    <div className="container-x py-10 md:py-14">
      <div className="mb-8">
        <h1 className="display text-5xl text-bone sm:text-6xl">
          {t.shop.title}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {t.shop.resultsCount(products.length)}
        </p>
      </div>

      <Suspense fallback={<div className="h-32" />}>
        <ShopControls />
      </Suspense>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="py-24 text-center">
          <p className="display text-5xl text-ink-line">∅</p>
          <p className="mt-4 text-lg font-semibold text-bone">{t.shop.empty}</p>
          <p className="mt-1 text-sm text-muted">{t.shop.emptyHint}</p>
        </div>
      )}
    </div>
  );
}
