import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ProductGallery from "@/components/ProductGallery";
import AddToCartForm from "@/components/AddToCartForm";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { getI18n } from "@/lib/i18n/server";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "TOPCAP" };
  return {
    title: `${product.name} — TOPCAP`,
    description: product.description?.slice(0, 150),
    openGraph: { images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { t, locale } = await getI18n();
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category, product.slug, 4);
  const onSale =
    typeof product.oldPrice === "number" && product.oldPrice > product.price;
  const soldOut = product.stock <= 0;

  return (
    <div className="container-x py-8 md:py-12">
      {/* breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-volt">{t.nav.home}</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-volt">{t.nav.shop}</Link>
        <span>/</span>
        <span className="text-bone">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <span className="chip mb-3">
            {categoryLabel(product.category, locale)}
          </span>
          <h1 className="display text-4xl text-bone sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-volt">
              {formatPrice(product.price, locale)}
            </span>
            {onSale && (
              <span className="text-lg text-muted line-through">
                {formatPrice(product.oldPrice as number, locale)}
              </span>
            )}
          </div>

          <div className="mt-3">
            {soldOut ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                {t.common.outOfStock}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-volt">
                <span className="h-2 w-2 rounded-full bg-volt" />
                {t.common.inStock}
              </span>
            )}
          </div>

          {product.description && (
            <div className="mt-6 border-t border-ink-line pt-6">
              <h2 className="label">{t.product.description}</h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
                {product.description}
              </p>
            </div>
          )}

          <div className="mt-8 border-t border-ink-line pt-8">
            <AddToCartForm product={product} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading title={t.product.related} />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
