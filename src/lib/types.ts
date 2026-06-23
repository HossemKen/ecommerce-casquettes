// Shared domain types used across server + client.

export type Locale = "ar" | "fr" | "en";

export interface Product {
  _id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // in DZD
  oldPrice?: number | null; // optional "was" price for sale badges
  images: string[]; // arbitrary image URLs pasted by the admin
  category: string; // e.g. snapback, trucker, dad, fitted, beanie
  colors: string[];
  sizes: string[];
  stock: number;
  featured: boolean;
  createdAt: string; // ISO string (serialisable to client)
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  size?: string;
  color?: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    wilaya: string; // wilaya code, e.g. "16"
    address: string;
    notes?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

// Cart line stored client-side in localStorage.
export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  qty: number;
  size?: string;
  color?: string;
  stock: number;
}
