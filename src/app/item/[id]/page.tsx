import { ItemDetail } from "@/components/menu/ItemDetail";
import { getMenuItem } from "@/lib/menu";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  const item = await getMenuItem(params.id);
  return { title: item?.name ?? "Item" };
}

export default async function ItemPage({
  params,
}: {
  params: { id: string };
}) {
  const item = await getMenuItem(params.id);
  if (!item) notFound();
  return <ItemDetail item={item} />;
}
