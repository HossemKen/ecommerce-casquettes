import AdminShell from "@/components/admin/AdminShell";
import AdminProducts from "@/components/admin/AdminProducts";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getAllProducts();
  return (
    <AdminShell>
      <AdminProducts products={products} />
    </AdminShell>
  );
}
