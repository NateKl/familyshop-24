import * as React from "react";
import { cn } from "@/lib/utils";

export interface PriceProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  currency?: "EUR" | "USD" | "GBP";
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "sale" | "discount" | "muted";
  showDecimals?: boolean;
  originalPrice?: number;
  showDiscountPercent?: boolean;
}

const Price = React.forwardRef<HTMLSpanElement, PriceProps>(
  (
    {
      className,
      value,
      currency = "EUR",
      size = "md",
      variant = "default",
      showDecimals = true,
      originalPrice,
      showDiscountPercent = false,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-xl",
      xl: "text-2xl font-bold",
    };

    const variants = {
      default: "text-gray-900",
      sale: "text-red-600 font-semibold",
      discount: "text-green-600 font-semibold",
      muted: "text-gray-500",
    };

    const formatPrice = (amount: number): string => {
      return new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: showDecimals ? 2 : 0,
        maximumFractionDigits: showDecimals ? 2 : 0,
      }).format(amount);
    };

    const calculateDiscount = (): number => {
      if (!originalPrice || originalPrice <= value) return 0;
      return Math.round(((originalPrice - value) / originalPrice) * 100);
    };

    const discountPercent = calculateDiscount();

    return (
      <div className={cn("inline-flex flex-col", className)} {...props}>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            ref={ref}
            className={cn(
              "tabular-nums tracking-tight",
              sizes[size],
              variants[variant]
            )}
          >
            {formatPrice(value)}
          </span>

          {originalPrice && originalPrice > value && (
            <>
              <span
                className={cn(
                  "text-gray-400 line-through",
                  size === "xl" ? "text-lg" : size === "lg" ? "text-base" : "text-sm"
                )}
              >
                {formatPrice(originalPrice)}
              </span>

              {showDiscountPercent && discountPercent > 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                  -{discountPercent}%
                </span>
              )}
            </>
          )}
        </div>

        {originalPrice && originalPrice > value && (
          <span className="text-xs text-green-600 mt-0.5">
            Du sparst {formatPrice(originalPrice - value)}
          </span>
        )}
      </div>
    );
  }
);

Price.displayName = "Price";

// Preis-Range Komponente für Varianten
interface PriceRangeProps extends Omit<PriceProps, "value" | "originalPrice"> {
  minPrice: number;
  maxPrice: number;
}

const PriceRange = React.forwardRef<HTMLDivElement, PriceRangeProps>(
  ({ minPrice, maxPrice, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("inline-flex items-center gap-1", className)}>
        <Price value={minPrice} {...props} />
        <span className="text-gray-400">—</span>
        <Price value={maxPrice} {...props} />
      </div>
    );
  }
);

PriceRange.displayName = "PriceRange";

// Einzelpreis-Komponente für Warenkorb (mit Stückzahl)
interface UnitPriceProps extends PriceProps {
  quantity: number;
  unitLabel?: string;
}

const UnitPrice = React.forwardRef<HTMLDivElement, UnitPriceProps>(
  ({ value, quantity, unitLabel = "Stück", className, ...props }, ref) => {
    const unitPrice = value / quantity;

    return (
      <div
        ref={ref}
        className={cn("flex flex-col text-right", className)}
      >
        <Price value={value} {...props} />
        <span className="text-xs text-gray-500">
          ({new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
          }).format(unitPrice)} / {unitLabel})
        </span>
      </div>
    );
  }
);

UnitPrice.displayName = "UnitPrice";

export { Price, PriceRange, UnitPrice };
