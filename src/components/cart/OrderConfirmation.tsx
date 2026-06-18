"use client";

import { useEffect } from "react";
import Link from "next/link";
import { BrewTicket } from "@/components/ui/BrewTicket";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { useCart } from "@/components/cart/CartProvider";
import { formatTimestamp } from "@/lib/utils";
import type { Order } from "@/types";

interface OrderConfirmationProps {
  order: Order | null;
  isDemo?: boolean;
}

export function OrderConfirmation({ order, isDemo }: OrderConfirmationProps) {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  if (!order && !isDemo) {
    return (
      <Section className="pt-12 md:pt-20">
        <SectionHeader title="Order not found" />
        <Button href="/menu">Back to menu</Button>
      </Section>
    );
  }

  const ticketNumber = order?.ticket_number ?? "TKT-DEMO";
  const pickupTime = order?.pickup_time ?? "Today";
  const items =
    order?.items.map((item, i) => ({
      id: String(i),
      menuItemId: item.menuItemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      customization: item.customization,
    })) ?? [];

  return (
    <Section className="pt-12 md:pt-20">
      <SectionHeader
        label="Confirmed"
        title="Your ticket is on the bar"
        description={
          isDemo
            ? "Demo mode — order saved locally. Connect Supabase and Stripe for live checkout."
            : "We've received your order. See you at pickup."
        }
      />

      <div className="flex flex-col items-start gap-8 md:flex-row md:items-start">
        <BrewTicket
          items={items}
          ticketNumber={ticketNumber}
          timestamp={
            order?.created_at
              ? formatTimestamp(new Date(order.created_at))
              : formatTimestamp()
          }
          subtotal={order?.total}
          animate
          footer={
            <div className="space-y-1 font-mono text-xs text-warm-grey">
              <p>
                Status:{" "}
                <span className="text-verdigris">
                  {order?.status ?? "confirmed"}
                </span>
              </p>
              <p>
                Ready by:{" "}
                <span className="text-ink">{pickupTime}</span>
              </p>
            </div>
          }
        />

        <div className="space-y-4">
          <p className="font-body text-warm-grey">
            Show your ticket number at the counter. We'll call your name when
            it's ready.
          </p>
          <Button href="/menu">Order again</Button>
          <Link
            href="/"
            className="block font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
          >
            Back home
          </Link>
        </div>
      </div>
    </Section>
  );
}
