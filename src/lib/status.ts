import type { OrderStatus } from "@/lib/types";

// Tailwind classes for each order status badge (shared by admin + storefront).
export const STATUS_STYLE: Record<OrderStatus, string> = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  shipped: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  delivered: "bg-volt/15 text-volt border-volt/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};
