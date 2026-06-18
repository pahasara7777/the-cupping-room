import { OrderConfirmation } from "@/components/cart/OrderConfirmation";
import { getOrder } from "@/lib/orders";

export const metadata = {
  title: "Order confirmed",
};

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { demo?: string };
}) {
  const order = await getOrder(params.id);
  const isDemo = searchParams.demo === "1";

  return <OrderConfirmation order={order} isDemo={isDemo || !order} />;
}
