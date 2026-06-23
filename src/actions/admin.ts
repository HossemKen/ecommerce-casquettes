"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  SESSION_COOKIE,
  checkPassword,
  createSessionToken,
  verifySessionToken,
} from "@/lib/auth";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  slugExists,
  type ProductInput,
} from "@/lib/products";
import { updateOrderStatus } from "@/lib/orders";
import { slugify } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

async function requireAdmin(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const ok = await verifySessionToken(token);
  if (!ok) throw new Error("Unauthorized");
}

// ---------- auth ----------

export async function loginAction(
  password: string
): Promise<{ ok: boolean }> {
  if (!checkPassword(password)) return { ok: false };
  const token = await createSessionToken();
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true };
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

// ---------- products ----------

export interface ProductFormData {
  id?: string;
  name: string;
  slug?: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  images: string[];
  category: string;
  colors: string[];
  sizes: string[];
  stock: number;
  featured: boolean;
}

export async function saveProductAction(
  data: ProductFormData
): Promise<{ ok: boolean; slug?: string; error?: string }> {
  try {
    await requireAdmin();

    const name = data.name?.trim();
    if (!name) return { ok: false, error: "Name is required" };
    if (!Array.isArray(data.images) || data.images.filter(Boolean).length === 0) {
      return { ok: false, error: "At least one image URL is required" };
    }

    // resolve a unique slug
    let baseSlug = (data.slug?.trim() ? slugify(data.slug) : slugify(name)) || "cap";
    let slug = baseSlug;
    let n = 2;
    while (await slugExists(slug, data.id)) {
      slug = `${baseSlug}-${n++}`;
    }

    const input: ProductInput = {
      name,
      slug,
      description: data.description?.trim() || "",
      price: Math.max(0, Math.round(Number(data.price) || 0)),
      oldPrice:
        data.oldPrice && Number(data.oldPrice) > 0
          ? Math.round(Number(data.oldPrice))
          : null,
      images: data.images.map((s) => s.trim()).filter(Boolean),
      category: data.category || "snapback",
      colors: (data.colors || []).map((s) => s.trim()).filter(Boolean),
      sizes: (data.sizes || []).map((s) => s.trim()).filter(Boolean),
      stock: Math.max(0, Math.round(Number(data.stock) || 0)),
      featured: Boolean(data.featured),
    };

    if (data.id) {
      await updateProduct(data.id, input);
    } else {
      await createProduct(input);
    }

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");
    if (data.id) revalidatePath(`/products/${slug}`);

    return { ok: true, slug };
  } catch (err) {
    console.error("saveProductAction failed:", err);
    return { ok: false, error: "server" };
  }
}

export async function deleteProductAction(
  id: string
): Promise<{ ok: boolean }> {
  try {
    await requireAdmin();
    await deleteProduct(id);
    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");
    return { ok: true };
  } catch (err) {
    console.error("deleteProductAction failed:", err);
    return { ok: false };
  }
}

// ---------- orders ----------

const VALID_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export async function setOrderStatusAction(
  id: string,
  status: OrderStatus
): Promise<{ ok: boolean }> {
  try {
    await requireAdmin();
    if (!VALID_STATUSES.includes(status)) return { ok: false };
    await updateOrderStatus(id, status);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    console.error("setOrderStatusAction failed:", err);
    return { ok: false };
  }
}
