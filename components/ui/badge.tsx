import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "accent"
    | "success"
    | "warning"
    | "danger"
    | "outline";
  size?: "sm" | "md" | "lg";
  clickable?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      clickable = false,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      default: "bg-gray-100 text-gray-800 border-gray-200",
      primary: "bg-[#c7a99e] text-white border-[#c7a99e]",
      secondary: "bg-[#0ea5e9] text-white border-[#0ea5e9]",
      accent: "bg-[#eab308] text-white border-[#eab308]",
      success: "bg-green-500 text-white border-green-500",
      warning: "bg-orange-500 text-white border-orange-500",
      danger: "bg-red-500 text-white border-red-500",
      outline: "bg-transparent border-2 border-gray-300 text-gray-700",
    };

    const sizes = {
      sm: "px-2 py-0.5 text-xs rounded",
      md: "px-2.5 py-0.5 text-sm rounded-md",
      lg: "px-3 py-1 text-base rounded-md",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-medium border",
          "transition-all duration-200",
          clickable && "cursor-pointer hover:opacity-80 active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

// Vordefinierte Kategorie-Badges für den Shop
const categoryBadges = {
  elektronik: { label: "Elektronik", variant: "primary" as const },
  mode: { label: "Mode", variant: "secondary" as const },
  haushalt: { label: "Haushalt", variant: "accent" as const },
  sport: { label: "Sport", variant: "success" as const },
  bucher: { label: "Bücher", variant: "warning" as const },
  spielzeug: { label: "Spielzeug", variant: "danger" as const },
  neu: { label: "Neu", variant: "primary" as const },
  sale: { label: "Sale", variant: "danger" as const },
  bestseller: { label: "Bestseller", variant: "accent" as const },
  limited: { label: "Limitiert", variant: "secondary" as const },
} as const;

export type CategoryBadgeType = keyof typeof categoryBadges;

interface CategoryBadgeProps extends Omit<BadgeProps, "variant"> {
  category: CategoryBadgeType;
}

const CategoryBadge = React.forwardRef<HTMLSpanElement, CategoryBadgeProps>(
  ({ category, ...props }, ref) => {
    const config = categoryBadges[category];
    if (!config) return null;

    return (
      <Badge ref={ref} variant={config.variant} {...props}>
        {config.label}
      </Badge>
    );
  }
);

CategoryBadge.displayName = "CategoryBadge";

export { Badge, CategoryBadge, categoryBadges };
