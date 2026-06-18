import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createServerClient } from "@/lib/supabase/server";
import type { CartItem, OrderItem } from "@/types";
import { generateTicketNumber } from "@/lib/utils";

interface CheckoutBody {
  items: CartItem[];
  ticketNumber: string;
  pickupTime: string;
  email?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutBody = await request.json();
    const { items, pickupTime, email } = body;
    let { ticketNumber } = body;

    if (!items?.length) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    if (!pickupTime) {
      return NextResponse.json(
        { error: "Pickup time required" },
        { status: 400 }
      );
    }

    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderItems: OrderItem[] = items.map((item) => ({
      menuItemId: item.menuItemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      customization: item.customization,
    }));

    ticketNumber = ticketNumber || generateTicketNumber();

    const supabase = createServerClient();
    let orderId: string;

    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .insert({
          ticket_number: ticketNumber,
          items: orderItems as unknown as Record<string, unknown>[],
          status: "pending",
          pickup_time: pickupTime,
          total,
          customer_email: email || null,
        } as never)
        .select("id")
        .single();

      if (error) {
        console.error("Supabase order insert error:", error);
        orderId = crypto.randomUUID();
      } else {
        orderId = (data as { id: string }).id;
      }
    } else {
      orderId = crypto.randomUUID();
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey || stripeKey.includes("placeholder")) {
      return NextResponse.json({
        demo: true,
        orderId,
        ticketNumber,
      });
    }

    const stripe = getStripe();
    const origin = request.headers.get("origin") ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: email || undefined,
      line_items: items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            description: item.tastingNote,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      metadata: {
        orderId,
        ticketNumber,
        pickupTime,
      },
      success_url: `${origin}/order/${orderId}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    if (supabase) {
      await supabase
        .from("orders")
        .update({ status: "pending" } as never)
        .eq("id", orderId);
    }

    return NextResponse.json({ url: session.url, orderId });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
