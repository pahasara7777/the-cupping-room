import type { MenuItem } from "@/types";

export const FALLBACK_MENU: MenuItem[] = [
  {
    id: "1",
    name: "Ethiopia Guji",
    category: "pour-over",
    price: 5.5,
    tasting_notes: "Blueberry, jasmine, bergamot",
    origin: "Guji Zone, Ethiopia",
    process: "Natural",
    image_url: null,
    available: true,
  },
  {
    id: "2",
    name: "Colombia Huila",
    category: "pour-over",
    price: 5.0,
    tasting_notes: "Caramel, red apple, milk chocolate",
    origin: "Huila, Colombia",
    process: "Washed",
    image_url: null,
    available: true,
  },
  {
    id: "3",
    name: "Espresso",
    category: "espresso",
    price: 3.5,
    tasting_notes: "Dark chocolate, hazelnut, dried fig",
    origin: "House blend",
    process: "Medium roast",
    image_url: null,
    available: true,
  },
  {
    id: "4",
    name: "Cortado",
    category: "espresso",
    price: 4.5,
    tasting_notes: "Velvety, balanced, low acidity",
    origin: "House blend",
    process: "Medium roast",
    image_url: null,
    available: true,
  },
  {
    id: "5",
    name: "Flat White",
    category: "espresso",
    price: 5.0,
    tasting_notes: "Silky microfoam, cocoa finish",
    origin: "House blend",
    process: "Medium roast",
    image_url: null,
    available: true,
  },
  {
    id: "6",
    name: "Matcha Latte",
    category: "tea",
    price: 5.5,
    tasting_notes: "Umami, sweet grass, creamy",
    origin: "Uji, Kyoto",
    process: "Ceremonial grade",
    image_url: null,
    available: true,
  },
  {
    id: "7",
    name: "Hojicha",
    category: "tea",
    price: 4.0,
    tasting_notes: "Toasted rice, warm caramel",
    origin: "Shizuoka, Japan",
    process: "Roasted green tea",
    image_url: null,
    available: true,
  },
  {
    id: "8",
    name: "Morning Bun",
    category: "food",
    price: 4.5,
    tasting_notes: "Orange zest, laminated layers",
    origin: "In-house bakery",
    process: "Daily bake",
    image_url: null,
    available: true,
  },
  {
    id: "9",
    name: "Avocado Toast",
    category: "food",
    price: 9.0,
    tasting_notes: "Sourdough, chili flake, lemon",
    origin: "Local bakery",
    process: "To order",
    image_url: null,
    available: true,
  },
  {
    id: "10",
    name: "Kenya AA",
    category: "pour-over",
    price: 6.0,
    tasting_notes: "Blackcurrant, grapefruit, winey",
    origin: "Nyeri, Kenya",
    process: "Washed",
    image_url: null,
    available: true,
  },
];

export async function getMenuItems(): Promise<MenuItem[]> {
  const { createServerClient } = await import("@/lib/supabase/server");
  const supabase = createServerClient();

  if (!supabase) {
    return FALLBACK_MENU;
  }

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("available", true)
    .order("category")
    .order("name");

  if (error || !data?.length) {
    return FALLBACK_MENU;
  }

  return data as MenuItem[];
}

export async function getMenuItem(id: string): Promise<MenuItem | null> {
  const { createServerClient } = await import("@/lib/supabase/server");
  const supabase = createServerClient();

  if (!supabase) {
    return FALLBACK_MENU.find((item) => item.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return FALLBACK_MENU.find((item) => item.id === id) ?? null;
  }

  return data as MenuItem;
}

export async function getTodaysRoast(): Promise<MenuItem | null> {
  const items = await getMenuItems();
  const pourOvers = items.filter((i) => i.category === "pour-over");
  return pourOvers[0] ?? null;
}
