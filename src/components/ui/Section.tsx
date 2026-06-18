import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "milk" | "ink";
}

const variants = {
  default: "bg-paper",
  milk: "bg-milk",
  ink: "bg-ink text-milk",
};

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section id={id} className={cn("px-4 py-16 md:px-8 md:py-24", variants[variant], className)}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  inverted?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  inverted = false,
}: SectionHeaderProps) {
  return (
    <header className={cn("mb-10 md:mb-14", className)}>
      {label && (
        <p
          className={cn(
            "mb-2 font-mono text-xs uppercase tracking-widest",
            inverted ? "text-milk/60" : "text-warm-grey"
          )}
        >
          {label}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold tracking-display md:text-4xl",
          inverted ? "text-milk" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl font-body text-lg leading-relaxed",
            inverted ? "text-milk/80" : "text-warm-grey"
          )}
        >
          {description}
        </p>
      )}
    </header>
  );
}
