
import { useProfile } from '@/contexts/profile-context';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function BalanceDisplay() {
  const { profile, loading } = useProfile();

  if (loading || !profile) {
    return (
      <Card className="p-4 w-full">
        <Skeleton className="h-5 w-32 mb-2" />
        <Skeleton className="h-8 w-48" />
      </Card>
    );
  }

  // Format the balance based on currency
  const formatCurrency = (amount: number, currency: string) => {
    try {
      return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: currency || 'USD',
        maximumFractionDigits: 0
      }).format(amount);
    } catch (error) {
      console.error('Error formatting currency:', error);
      return `${currency || 'USD'} ${amount}`;
    }
  };

  const formattedBalance = formatCurrency(profile.balance || 0, profile.currency || 'USD');

  return (
    <Card className="p-4 w-full bg-gradient-to-r from-green-500/80 to-blue-500/80 text-white">
      <p className="text-sm font-medium opacity-90">Current Balance</p>
      <p className="text-xl sm:text-2xl font-bold truncate">{formattedBalance}</p>
    </Card>
  );
}
