
import React from "react";
import { useLocalization } from "@/contexts/localization-context";

interface OrderSummaryProps {
  items: {
    label: string;
    amount: number;
  }[];
  total: number;
  currencySymbol: string;
  currencyCode?: string;
}

export function OrderSummary({
  items,
  total,
  currencySymbol,
  currencyCode = "USD"
}: OrderSummaryProps) {
  const { formatCurrency } = useLocalization();

  // Format price using the localization context if available
  const formatPrice = (price: number) => {
    if (formatCurrency) {
      // Use the full formatted currency string but remove the symbol
      // as we'll add it separately for consistent positioning
      const formatted = formatCurrency(price);
      // Extract just the number part (remove currency symbol)
      return formatted.replace(/[^\d.,]/g, '');
    }

    // Fallback formatting based on currency code
    const formatter = new Intl.NumberFormat(
      currencyCode === 'IDR' ? 'id-ID' : 'en-US',
      {
        minimumFractionDigits: ['JPY', 'IDR'].includes(currencyCode) ? 0 : 2,
        maximumFractionDigits: ['JPY', 'IDR'].includes(currencyCode) ? 0 : 2
      }
    );
    return formatter.format(price);
  };

  return (
    <div className="bg-secondary/20 p-4 rounded-xl space-y-2">
      <h3 className="font-medium">Order Summary</h3>

      {items.map((item, index) => (
        <div key={index} className="flex justify-between text-sm">
          <span className="text-muted-foreground">{item.label}</span>
          <span>
            {currencySymbol === '€' || currencySymbol === '₽' ?
              `${formatPrice(item.amount)} ${currencySymbol}` :
              `${currencySymbol} ${formatPrice(item.amount)}`}
          </span>
        </div>
      ))}

      <div className="border-t pt-2 mt-2 flex justify-between font-medium">
        <span>Total</span>
        <span>
          {currencySymbol === '€' || currencySymbol === '₽' ?
            `${formatPrice(total)} ${currencySymbol}` :
            `${currencySymbol} ${formatPrice(total)}`}
        </span>
      </div>
    </div>
  );
}
