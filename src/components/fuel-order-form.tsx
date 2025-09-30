
import { useFuelOrder } from '@/hooks/use-fuel-order';
import { useProfile } from '@/contexts/profile-context';
import { useCountry } from '@/contexts/country-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Loader2, Check, AlertCircle } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export function FuelOrderForm() {
  const { 
    fuelTypes, 
    selectedFuelType, 
    setSelectedFuelType,
    quantity, 
    setQuantity,
    isLoading,
    isPlacingOrder,
    calculateTotalPrice,
    canPlaceOrder,
    placeOrder
  } = useFuelOrder();

  const { profile } = useProfile();
  const { selectedCountry } = useCountry();
  const isMobile = useIsMobile();

  if (!selectedCountry) {
    return (
      <Card className="p-4">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <AlertCircle className="h-10 w-10 text-muted-foreground mb-2" />
          <h3 className="text-lg font-medium">Select Country First</h3>
          <p className="text-sm text-muted-foreground">
            Please select a country to see available fuel types
          </p>
        </div>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="flex flex-col items-center justify-center py-8">
          <Loader2 className="h-10 w-10 animate-spin text-primary mb-2" />
          <p className="text-sm text-muted-foreground">
            Loading fuel types for {selectedCountry.name}...
          </p>
        </div>
      </Card>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: selectedCountry.currency,
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setQuantity(isNaN(value) || value < 1 ? 1 : value);
  };

  const totalPrice = calculateTotalPrice();
  const hasEnoughBalance = profile ? profile.balance >= totalPrice : false;

  return (
    <Card className="p-4">
      <h3 className="text-lg font-medium mb-4">Order Fuel</h3>
      
      <div className="space-y-6">
        {/* Fuel Type Selection */}
        <div>
          <Label className="block mb-2">Select Fuel Type</Label>
          {fuelTypes.length > 0 ? (
            <RadioGroup 
              value={selectedFuelType || ""}
              onValueChange={setSelectedFuelType}
              className="grid grid-cols-2 gap-2"
            >
              {fuelTypes.map(fuel => (
                <div key={fuel.id} className="relative">
                  <RadioGroupItem
                    value={fuel.id}
                    id={`fuel-${fuel.id}`}
                    className="absolute opacity-0 peer"
                    disabled={!fuel.available}
                  />
                  <Label
                    htmlFor={`fuel-${fuel.id}`}
                    className={`flex flex-col items-center justify-center p-2 sm:p-3 border rounded-md cursor-pointer transition-all text-sm sm:text-base ${
                      selectedFuelType === fuel.id
                        ? "bg-primary/10 border-primary"
                        : "bg-background hover:bg-secondary/50"
                    } ${!fuel.available ? 'opacity-50 cursor-not-allowed' : ''} peer-disabled:opacity-50 peer-disabled:cursor-not-allowed`}
                  >
                    <span className="font-medium truncate">{fuel.name}</span>
                    <span className="text-xs text-muted-foreground mt-1 truncate">
                      {formatPrice(fuel.price)}/L
                    </span>
                    {!fuel.available && (
                      <span className="text-xs text-destructive mt-1">
                        Not Available
                      </span>
                    )}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : (
            <p className="text-muted-foreground text-center py-4">No fuel types available</p>
          )}
        </div>
        
        {/* Quantity Selection */}
        <div>
          <Label htmlFor="quantity" className="block mb-2">Quantity (Liters)</Label>
          <div className="flex items-center space-x-2">
            <Button 
              type="button" 
              variant="outline" 
              size="icon" 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1 || isPlacingOrder}
              className="flex-shrink-0"
            >
              -
            </Button>
            <Input
              id="quantity"
              type="number"
              inputMode="numeric"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              className="text-center"
              disabled={isPlacingOrder}
            />
            <Button 
              type="button" 
              variant="outline" 
              size="icon" 
              onClick={() => setQuantity(quantity + 1)}
              disabled={isPlacingOrder}
              className="flex-shrink-0"
            >
              +
            </Button>
          </div>
        </div>
        
        {/* Price Summary */}
        <div className="border rounded-md p-3 space-y-1">
          <div className="flex justify-between text-sm">
            <span>Unit Price:</span>
            <span>
              {selectedFuelType ? 
                formatPrice(fuelTypes.find(f => f.id === selectedFuelType)?.price || 0) + '/L' 
                : '-'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Quantity:</span>
            <span>{quantity} L</span>
          </div>
          <div className="flex justify-between font-medium pt-2 border-t mt-2">
            <span>Total Price:</span>
            <span className="break-all">{formatPrice(totalPrice)}</span>
          </div>
        </div>
        
        {/* Balance Warning */}
        {selectedFuelType && totalPrice > 0 && !hasEnoughBalance && (
          <div className="p-2 bg-red-500/10 border border-red-500/20 rounded-md text-sm text-red-600 dark:text-red-400">
            Insufficient balance. Please top up your account.
          </div>
        )}
        
        {/* Order Button */}
        <Button 
          type="button" 
          className="w-full"
          disabled={!canPlaceOrder() || isPlacingOrder}
          onClick={placeOrder}
        >
          {isPlacingOrder ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Place Order
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
