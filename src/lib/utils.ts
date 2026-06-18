export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatPriceFromDollars(dollars: number): string {
  return `$${dollars.toFixed(2)}`;
}

export function generateTicketNumber(): string {
  const prefix = "TKT";
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

export function formatTimestamp(date: Date = new Date()): string {
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    espresso: "Espresso",
    "pour-over": "Pour-Over",
    tea: "Tea",
    food: "Food",
  };
  return labels[category] ?? category;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
