
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

export interface FuelType {
  id: string;
  name: string;
  price: number;
  available?: boolean;
}

interface FuelTypeSelectorProps {
  fuelTypes: FuelType[];
  selectedFuelType: string;
  setSelectedFuelType: (value: string) => void;
  currencySymbol: string;
  isLoading?: boolean;
}

export function FuelTypeSelector({
  fuelTypes,
  selectedFuelType,
  setSelectedFuelType,
  currencySymbol,
  isLoading = false
}: FuelTypeSelectorProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((_, index) => (
          <Skeleton key={index} className="h-24 rounded-xl" />
        ))}
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  return (
    <RadioGroup 
      value={selectedFuelType} 
      onValueChange={setSelectedFuelType}
      className="grid grid-cols-2 sm:grid-cols-3 gap-2"
    >
      {fuelTypes.map(fuel => (
        <div key={fuel.id} className="relative">
          <RadioGroupItem
            value={fuel.id}
            id={`fuel-${fuel.id}`}
            className="absolute opacity-0 peer"
            disabled={fuel.available === false}
          />
          <Label
            htmlFor={`fuel-${fuel.id}`}
            className={`flex flex-col items-center justify-center p-3 border rounded-xl cursor-pointer transition-all ${
              selectedFuelType === fuel.id
                ? "bg-primary/10 border-primary"
                : "bg-background hover:bg-secondary/50"
            } ${fuel.available === false ? 'opacity-50 cursor-not-allowed' : ''} peer-disabled:opacity-50 peer-disabled:cursor-not-allowed`}
          >
            <span className="font-medium">{fuel.name}</span>
            <span className="text-xs text-muted-foreground mt-1">
              {currencySymbol} {formatPrice(fuel.price)}/L
            </span>
            {fuel.available === false && (
              <span className="text-xs text-destructive mt-1">
                Not Available
              </span>
            )}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
