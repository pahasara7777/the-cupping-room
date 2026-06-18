"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartCustomization, CartItem } from "@/types";
import { generateTicketNumber } from "@/lib/utils";

interface AddItemParams {
  menuItemId: string;
  name: string;
  price: number;
  tastingNote?: string;
  customization?: CartCustomization;
}

interface CartContextValue {
  items: CartItem[];
  ticketNumber: string;
  itemCount: number;
  subtotal: number;
  lastAddedAt: number | null;
  addItem: (params: AddItemParams) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "cupping-room-cart";

function loadCart(): { items: CartItem[]; ticketNumber: string } {
  if (typeof window === "undefined") {
    return { items: [], ticketNumber: generateTicketNumber() };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        items: parsed.items ?? [],
        ticketNumber: parsed.ticketNumber ?? generateTicketNumber(),
      };
    }
  } catch {
    /* ignore */
  }
  return { items: [], ticketNumber: generateTicketNumber() };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ticketNumber, setTicketNumber] = useState("");
  const [lastAddedAt, setLastAddedAt] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadCart();
    setItems(saved.items);
    setTicketNumber(saved.ticketNumber);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ items, ticketNumber })
    );
  }, [items, ticketNumber, hydrated]);

  const addItem = useCallback(
    ({
      menuItemId,
      name,
      price,
      tastingNote,
      customization = {},
    }: AddItemParams) => {
      setItems((prev) => {
        const existing = prev.find(
          (i) =>
            i.menuItemId === menuItemId &&
            JSON.stringify(i.customization) === JSON.stringify(customization)
        );
        if (existing) {
          return prev.map((i) =>
            i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [
          ...prev,
          {
            id: crypto.randomUUID(),
            menuItemId,
            name,
            price,
            quantity: 1,
            customization,
            tastingNote,
          },
        ];
      });
      setLastAddedAt(Date.now());
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setTicketNumber(generateTicketNumber());
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      ticketNumber,
      itemCount,
      subtotal,
      lastAddedAt,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      ticketNumber,
      itemCount,
      subtotal,
      lastAddedAt,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
