"use client";

import { BrewTicket } from "@/components/ui/BrewTicket";
import { useCart } from "@/components/cart/CartProvider";
import { useEffect, useState } from "react";

export function FloatingTicket() {
  const { items, ticketNumber, lastAddedAt } = useCart();
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!lastAddedAt) return;

    setVisible(true);
    setAnimate(true);

    const hideTimer = setTimeout(() => setVisible(false), 4000);
    const animTimer = setTimeout(() => setAnimate(false), 500);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(animTimer);
    };
  }, [lastAddedAt]);

  if (!visible || items.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-40 md:bottom-8 md:right-8"
      aria-live="polite"
    >
      <BrewTicket
        items={items}
        ticketNumber={ticketNumber}
        animate={animate}
        className="shadow-lg"
      />
    </div>
  );
}
