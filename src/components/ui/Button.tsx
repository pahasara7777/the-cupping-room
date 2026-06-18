import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "stamp";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-verdigris text-milk hover:bg-verdigris/90 active:bg-verdigris/80",
  secondary:
    "bg-transparent border border-ink/20 text-ink hover:bg-ink/5 active:bg-ink/10",
  ghost: "bg-transparent text-verdigris hover:bg-verdigris/10",
  stamp: "bg-stamp text-milk hover:bg-stamp/90 active:bg-stamp/80",
};

const baseClasses =
  "inline-flex items-center justify-center px-5 py-2.5 font-display text-sm font-bold tracking-display transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, href, ...props }, ref) => {
    const classes = cn(baseClasses, variants[variant], className);

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
