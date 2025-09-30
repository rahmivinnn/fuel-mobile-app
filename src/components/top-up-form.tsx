
import { useState } from 'react';
import { useTopUp } from '@/hooks/use-top-up';
import { useCountry } from '@/contexts/country-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Loader2, Plus } from 'lucide-react';

export function TopUpForm() {
  const { amount, setAmount, isProcessing, calculateLocalAmount, handleTopUp } = useTopUp();
  const { selectedCountry } = useCountry();
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setAmount(isNaN(value) ? 0 : value);
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: currency,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (showConfirmation) {
      const success = await handleTopUp();
      if (success) {
        setShowConfirmation(false);
      }
    } else {
      setShowConfirmation(true);
    }
  };

  return (
    <Card className="p-4">
      <h3 className="text-lg font-medium mb-4">Top Up Your Balance</h3>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Amount to Top Up (USD)</label>
            <Input
              type="number"
              inputMode="decimal"
              min="1"
              value={amount}
              onChange={handleInputChange}
              className="w-full"
              disabled={isProcessing || showConfirmation}
            />
          </div>
          
          {selectedCountry && selectedCountry.currency !== 'USD' && (
            <div className="p-2 bg-secondary/50 rounded-md text-sm">
              <p className="font-medium">Conversion</p>
              <p className="text-muted-foreground">
                {formatCurrency(amount, 'USD')} = {formatCurrency(calculateLocalAmount(), selectedCountry.currency)}
              </p>
            </div>
          )}
          
          {showConfirmation && (
            <div className="p-3 border rounded-md bg-yellow-500/10 border-yellow-500/30">
              <p className="font-medium">Confirm Top Up</p>
              <p className="text-sm mb-2">Are you sure you want to add {formatCurrency(calculateLocalAmount(), selectedCountry?.currency || 'USD')} to your account?</p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowConfirmation(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={amount <= 0 || isProcessing || !selectedCountry}
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : showConfirmation ? (
              'Confirm Top Up'
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Top Up
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
