export type MenuCategory =
  | "espresso"
  | "pour-over"
  | "tea"
  | "food";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  tasting_notes: string;
  origin: string | null;
  process: string | null;
  image_url: string | null;
  available: boolean;
}

export interface CartCustomization {
  size?: "8oz" | "12oz" | "16oz";
  milk?: "whole" | "oat" | "almond" | "none";
  shots?: 1 | 2 | 3;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  customization: CartCustomization;
  tastingNote?: string;
}

export type OrderStatus = "pending" | "paid" | "preparing" | "ready" | "picked_up";

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  customization: CartCustomization;
}

export interface Order {
  id: string;
  ticket_number: string;
  items: OrderItem[];
  status: OrderStatus;
  pickup_time: string;
  total: number;
  created_at: string;
  customer_email?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  loyalty_points: number;
}
