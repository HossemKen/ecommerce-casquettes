"use server";

import { getProductById } from "@/lib/products";
import { createOrder } from "@/lib/orders";
import { isDbConfigured } from "@/lib/mongodb";
import { shippingFor, getWilaya } from "@/lib/wilayas";
import type { OrderItem } from "@/lib/types";

export interface CheckoutPayload {
  customer: {
    name: string;
    phone: string;
    wilaya: string;
    address: string;
    notes?: string;
  };
  items: { productId: string; size?: string; color?: string; qty: number }[];
}

export interface CheckoutResult {
  ok: boolean;
  orderNumber?: string;
  error?: "validation" | "empty" | "db" | "server";
}

function isValidPhone(phone: string): boolean {
  // Algerian-friendly: 9–13 digits, optional leading + / 0
  const digits = phone.replace(/[\s.\-()]/g, "");
  return /^\+?\d{9,13}$/.test(digits);
}

export async function createOrderAction(
  payload: CheckoutPayload
): Promise<CheckoutResult> {
  try {
    if (!isDbConfigured()) return { ok: false, error: "db" };

    const { customer, items } = payload;

    // --- validate customer ---
    if (
      !customer?.name?.trim() ||
      !customer?.phone?.trim() ||
      !customer?.address?.trim() ||
      !getWilaya(customer.wilaya)
    ) {
      return { ok: false, error: "validation" };
    }
    if (!isValidPhone(customer.phone)) {
      return { ok: false, error: "validation" };
    }
    if (!Array.isArray(items) || items.length === 0) {
      return { ok: false, error: "empty" };
    }

    // --- recompute everything from the DB (never trust client prices) ---
    const orderItems: OrderItem[] = [];
    for (const it of items) {
      const qty = Math.max(1, Math.min(Number(it.qty) || 1, 99));
      const product = await getProductById(it.productId);
      if (!product) continue;
      orderItems.push({
        productId: product._id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        qty,
        image: product.images[0] || "",
        size: it.size || undefined,
        color: it.color || undefined,
      });
    }

    if (orderItems.length === 0) return { ok: false, error: "empty" };

    const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = shippingFor(customer.wilaya);
    const total = subtotal + shipping;

    const orderNumber = await createOrder({
      customer: {
        name: customer.name.trim().slice(0, 120),
        phone: customer.phone.trim().slice(0, 30),
        wilaya: customer.wilaya,
        address: customer.address.trim().slice(0, 400),
        notes: customer.notes?.trim().slice(0, 500) || undefined,
      },
      items: orderItems,
      subtotal,
      shipping,
      total,
    });

    return { ok: true, orderNumber };
  } catch (err) {
    console.error("createOrderAction failed:", err);
    return { ok: false, error: "server" };
  }
}
