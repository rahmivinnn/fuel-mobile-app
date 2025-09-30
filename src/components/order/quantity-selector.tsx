
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface QuantitySelectorProps {
  quantity: number;
  setQuantity: (value: number) => void;
  presets?: number[];
  minQuantity?: number;
  maxQuantity?: number;
}

export function QuantitySelector({
  quantity,
  setQuantity,
  presets = [5, 10, 20],
  minQuantity = 1,
  maxQuantity = 100
}: QuantitySelectorProps) {
  const handleQuantityChange = (value: string) => {
    const newQuantity = parseInt(value);
    if (!isNaN(newQuantity)) {
      if (newQuantity < minQuantity) {
        setQuantity(minQuantity);
      } else if (newQuantity > maxQuantity) {
        setQuantity(maxQuantity);
      } else {
        setQuantity(newQuantity);
      }
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {presets.map(amount => (
        <button
          key={amount}
          type="button"
          onClick={() => setQuantity(amount)}
          className={`px-4 py-2 border rounded-xl transition-all ${
            quantity === amount
              ? "bg-primary/10 border-primary"
              : "bg-background hover:bg-secondary/50"
          }`}
        >
          {amount} L
        </button>
      ))}
      <div className="relative flex-1 min-w-[100px]">
        <Input
          type="number"
          value={quantity}
          onChange={(e) => handleQuantityChange(e.target.value)}
          min={minQuantity}
          max={maxQuantity}
          className="rounded-xl"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          L
        </span>
      </div>
    </div>
  );
}
