import { randomInt } from "crypto";
import { ObjectId, type Document } from "mongodb";
import { getDb, isDbConfigured } from "@/lib/mongodb";
import type { Order, OrderItem, OrderStatus } from "@/lib/types";

const COLLECTION = "orders";

function mapOrder(doc: Document): Order {
  return {
    _id: doc._id.toString(),
    orderNumber: doc.orderNumber,
    customer: doc.customer,
    items: doc.items ?? [],
    subtotal: doc.subtotal ?? 0,
    shipping: doc.shipping ?? 0,
    total: doc.total ?? 0,
    status: doc.status ?? "pending",
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : doc.createdAt ?? new Date(0).toISOString(),
  };
}

function generateOrderNumber(): string {
  const part = randomInt(0, 1_000_000).toString().padStart(6, "0");
  return `TC-${part}`;
}

export interface NewOrder {
  customer: Order["customer"];
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export async function createOrder(input: NewOrder): Promise<string> {
  const db = await getDb();
  const orderNumber = generateOrderNumber();
  await db.collection(COLLECTION).insertOne({
    orderNumber,
    customer: input.customer,
    items: input.items,
    subtotal: input.subtotal,
    shipping: input.shipping,
    total: input.total,
    status: "pending" as OrderStatus,
    createdAt: new Date(),
  });
  return orderNumber;
}

export async function getOrderByNumber(
  orderNumber: string
): Promise<Order | null> {
  if (!isDbConfigured()) return null;
  try {
    const db = await getDb();
    const doc = await db.collection(COLLECTION).findOne({ orderNumber });
    return doc ? mapOrder(doc) : null;
  } catch (err) {
    console.error("getOrderByNumber failed:", err);
    return null;
  }
}

export async function getOrders(): Promise<Order[]> {
  if (!isDbConfigured()) return [];
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .limit(500)
      .toArray();
    return docs.map(mapOrder);
  } catch (err) {
    console.error("getOrders failed:", err);
    return [];
  }
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<void> {
  if (!ObjectId.isValid(id)) throw new Error("Invalid order id");
  const db = await getDb();
  await db
    .collection(COLLECTION)
    .updateOne({ _id: new ObjectId(id) }, { $set: { status } });
}

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  revenue: number;
  recentOrders: Order[];
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const empty: DashboardStats = {
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    revenue: 0,
    recentOrders: [],
  };
  if (!isDbConfigured()) return empty;
  try {
    const db = await getDb();
    const [totalProducts, totalOrders, pendingOrders, recentDocs, deliveredDocs] =
      await Promise.all([
        db.collection("products").countDocuments(),
        db.collection(COLLECTION).countDocuments(),
        db.collection(COLLECTION).countDocuments({ status: "pending" }),
        db
          .collection(COLLECTION)
          .find({})
          .sort({ createdAt: -1 })
          .limit(6)
          .toArray(),
        db
          .collection(COLLECTION)
          .find({ status: "delivered" })
          .toArray(),
      ]);
    const revenue = deliveredDocs.reduce(
      (sum, o) => sum + (o.total ?? 0),
      0
    );
    return {
      totalProducts,
      totalOrders,
      pendingOrders,
      revenue,
      recentOrders: recentDocs.map(mapOrder),
    };
  } catch (err) {
    console.error("getDashboardStats failed:", err);
    return empty;
  }
}
