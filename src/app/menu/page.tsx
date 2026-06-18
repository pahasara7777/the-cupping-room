import { MenuPageContent } from "@/components/menu/MenuLedger";
import { getMenuItems } from "@/lib/menu";

export const metadata = {
  title: "Menu",
};

export default async function MenuPage() {
  const items = await getMenuItems();
  return <MenuPageContent items={items} />;
}
