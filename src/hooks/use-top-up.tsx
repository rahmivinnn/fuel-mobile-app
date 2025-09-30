
import { useState } from 'react';
import { useProfile } from '@/contexts/profile-context';
import { useCountry } from '@/contexts/country-context';

export function useTopUp() {
  const [amount, setAmount] = useState<number>(10);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { topUp } = useProfile();
  const { selectedCountry, exchangeRate } = useCountry();

  const calculateLocalAmount = (): number => {
    if (!selectedCountry) return amount;
    return amount * exchangeRate;
  };

  const handleTopUp = async (): Promise<boolean> => {
    if (!selectedCountry || amount <= 0) return false;
    
    try {
      setIsProcessing(true);
      const localAmount = calculateLocalAmount();
      
      return await topUp(localAmount, selectedCountry.currency);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    amount,
    setAmount,
    isProcessing,
    calculateLocalAmount,
    handleTopUp
  };
}
