
import React from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    type: 'grocery' | 'fuel';
  };
  currencySymbol: string;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({ item, currencySymbol, onUpdateQuantity, onRemove }: CartItemProps) {
  const formattedPrice = new Intl.NumberFormat('id-ID').format(item.price);
  const totalPrice = new Intl.NumberFormat('id-ID').format(item.price * item.quantity);
  
  const handleDecrement = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.quantity - 1);
    }
  };
  
  const handleIncrement = () => {
    onUpdateQuantity(item.quantity + 1);
  };

  return (
    <div className="flex items-start space-x-4 py-2 border-b last:border-0">
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-medium text-sm">{item.name}</h4>
            <p className="text-sm text-muted-foreground">
              {currencySymbol} {formattedPrice} per {item.type === 'fuel' ? 'liter' : 'item'}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onRemove} className="h-8 w-8 p-0">
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Remove</span>
          </Button>
        </div>
        
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center border rounded-md">
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 px-2" 
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
            >
              -
            </Button>
            <span className="px-3 text-sm">{item.quantity}</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 px-2" 
              onClick={handleIncrement}
            >
              +
            </Button>
          </div>
          <p className="font-medium">
            {currencySymbol} {totalPrice}
          </p>
        </div>
      </div>
    </div>
  );
}
