import { ObjectId, type Document } from "mongodb";
import { getDb, isDbConfigured } from "@/lib/mongodb";
import type { Product } from "@/lib/types";

const COLLECTION = "products";

function mapProduct(doc: Document): Product {
  return {
    _id: doc._id.toString(),
    slug: doc.slug,
    name: doc.name,
    description: doc.description ?? "",
    price: doc.price ?? 0,
    oldPrice: doc.oldPrice ?? null,
    images: Array.isArray(doc.images) ? doc.images : [],
    category: doc.category ?? "snapback",
    colors: Array.isArray(doc.colors) ? doc.colors : [],
    sizes: Array.isArray(doc.sizes) ? doc.sizes : [],
    stock: typeof doc.stock === "number" ? doc.stock : 0,
    featured: Boolean(doc.featured),
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : doc.createdAt ?? new Date(0).toISOString(),
  };
}

export interface ProductQuery {
  category?: string;
  search?: string;
  sort?: "new" | "price-asc" | "price-desc";
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  if (!isDbConfigured()) return [];
  try {
    const db = await getDb();
    const filter: Document = {};
    if (query.category && query.category !== "all") {
      filter.category = query.category;
    }
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: "i" } },
        { description: { $regex: query.search, $options: "i" } },
      ];
    }
    let sort: Document = { createdAt: -1 };
    if (query.sort === "price-asc") sort = { price: 1 };
    else if (query.sort === "price-desc") sort = { price: -1 };

    const docs = await db
      .collection(COLLECTION)
      .find(filter)
      .sort(sort)
      .limit(200)
      .toArray();
    return docs.map(mapProduct);
  } catch (err) {
    console.error("getProducts failed:", err);
    return [];
  }
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  if (!isDbConfigured()) return [];
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
    if (docs.length > 0) return docs.map(mapProduct);
    // fallback: newest products if nothing is flagged featured
    const fallback = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
    return fallback.map(mapProduct);
  } catch (err) {
    console.error("getFeaturedProducts failed:", err);
    return [];
  }
}

export async function getNewProducts(limit = 8): Promise<Product[]> {
  if (!isDbConfigured()) return [];
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
    return docs.map(mapProduct);
  } catch (err) {
    console.error("getNewProducts failed:", err);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isDbConfigured()) return null;
  try {
    const db = await getDb();
    const doc = await db.collection(COLLECTION).findOne({ slug });
    return doc ? mapProduct(doc) : null;
  } catch (err) {
    console.error("getProductBySlug failed:", err);
    return null;
  }
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
  limit = 4
): Promise<Product[]> {
  if (!isDbConfigured()) return [];
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({ category, slug: { $ne: excludeSlug } })
      .limit(limit)
      .toArray();
    return docs.map(mapProduct);
  } catch (err) {
    console.error("getRelatedProducts failed:", err);
    return [];
  }
}

// ---------- admin / write ----------

export async function getAllProducts(): Promise<Product[]> {
  return getProducts({ sort: "new" });
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isDbConfigured() || !ObjectId.isValid(id)) return null;
  try {
    const db = await getDb();
    const doc = await db
      .collection(COLLECTION)
      .findOne({ _id: new ObjectId(id) });
    return doc ? mapProduct(doc) : null;
  } catch (err) {
    console.error("getProductById failed:", err);
    return null;
  }
}

export type ProductInput = Omit<Product, "_id" | "createdAt">;

export async function createProduct(input: ProductInput): Promise<string> {
  const db = await getDb();
  const res = await db.collection(COLLECTION).insertOne({
    ...input,
    createdAt: new Date(),
  });
  return res.insertedId.toString();
}

export async function updateProduct(
  id: string,
  input: ProductInput
): Promise<void> {
  if (!ObjectId.isValid(id)) throw new Error("Invalid product id");
  const db = await getDb();
  await db
    .collection(COLLECTION)
    .updateOne({ _id: new ObjectId(id) }, { $set: { ...input } });
}

export async function deleteProduct(id: string): Promise<void> {
  if (!ObjectId.isValid(id)) throw new Error("Invalid product id");
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function slugExists(
  slug: string,
  exceptId?: string
): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const db = await getDb();
  const filter: Document = { slug };
  if (exceptId && ObjectId.isValid(exceptId)) {
    filter._id = { $ne: new ObjectId(exceptId) };
  }
  const doc = await db.collection(COLLECTION).findOne(filter);
  return Boolean(doc);
}
