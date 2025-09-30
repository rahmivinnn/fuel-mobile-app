
import { useState, useEffect } from 'react';
import { getFuelTypes, createOrder } from '@/services/api';
import { useProfile } from '@/contexts/profile-context';
import { useCountry } from '@/contexts/country-context';
import { useToast } from '@/hooks/use-toast';

interface FuelType {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export function useFuelOrder() {
  const [fuelTypes, setFuelTypes] = useState<FuelType[]>([]);
  const [selectedFuelType, setSelectedFuelType] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  
  const { profile, checkBalance, deductBalance } = useProfile();
  const { selectedCountry, exchangeRate } = useCountry();
  const { toast } = useToast();

  // Load fuel types when country changes
  useEffect(() => {
    const loadFuelTypes = async () => {
      if (!selectedCountry) return;
      
      try {
        setIsLoading(true);
        setSelectedFuelType(null);
        
        const fuels = await getFuelTypes(selectedCountry.code);
        setFuelTypes(fuels);
        
        // Select first available fuel type by default
        const availableFuel = fuels.find(fuel => fuel.available);
        if (availableFuel) {
          setSelectedFuelType(availableFuel.id);
        }
      } catch (error) {
        console.error('Failed to load fuel types:', error);
        toast({
          title: "Error",
          description: "Failed to load fuel types. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadFuelTypes();
  }, [selectedCountry]);

  const calculateTotalPrice = (): number => {
    if (!selectedFuelType || !selectedCountry) return 0;
    
    const fuelType = fuelTypes.find(f => f.id === selectedFuelType);
    if (!fuelType) return 0;
    
    return fuelType.price * quantity;
  };

  const canPlaceOrder = (): boolean => {
    if (!selectedCountry || !selectedFuelType || !profile) return false;
    
    const totalPrice = calculateTotalPrice();
    return totalPrice > 0 && checkBalance(totalPrice);
  };

  const placeOrder = async (): Promise<boolean> => {
    if (!canPlaceOrder()) {
      toast({
        title: "Cannot Place Order",
        description: "Please select a country, fuel type, and ensure you have sufficient balance.",
        variant: "destructive",
      });
      return false;
    }

    try {
      setIsPlacingOrder(true);
      
      const fuelType = fuelTypes.find(f => f.id === selectedFuelType);
      if (!fuelType || !selectedCountry) throw new Error('Invalid selection');
      
      const totalPrice = calculateTotalPrice();
      
      // Check balance again before order
      if (!checkBalance(totalPrice)) {
        toast({
          title: "Insufficient Balance",
          description: "Your balance is not enough for this order.",
          variant: "destructive",
        });
        return false;
      }
      
      // Create order
      const orderData = {
        fuelType: selectedFuelType as string,
        quantity,
        totalAmount: totalPrice,
        currency: selectedCountry.currency
      };
      
      const orderResult = await createOrder(orderData);
      
      // Deduct balance
      const balanceDeducted = await deductBalance(totalPrice, orderResult.id);
      if (!balanceDeducted) {
        throw new Error('Failed to deduct balance');
      }
      
      toast({
        title: "Order Placed Successfully",
        description: `You've ordered ${quantity} liters of ${fuelType.name}`,
      });
      
      return true;
    } catch (error) {
      console.error('Error placing order:', error);
      toast({
        title: "Order Failed",
        description: "Failed to place your order. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return {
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
  };
}
