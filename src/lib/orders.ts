import { createServerClient } from "@/lib/supabase/server";
import type { Order, OrderItem } from "@/types";

export async function getOrder(id: string): Promise<Order | null> {
  const supabase = createServerClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as {
    id: string;
    ticket_number: string;
    items: OrderItem[];
    status: string;
    pickup_time: string;
    total: number;
    created_at: string;
    customer_email: string | null;
  };

  return {
    id: row.id,
    ticket_number: row.ticket_number,
    items: row.items,
    status: row.status as Order["status"],
    pickup_time: row.pickup_time,
    total: row.total,
    created_at: row.created_at,
    customer_email: row.customer_email ?? undefined,
  };
}
