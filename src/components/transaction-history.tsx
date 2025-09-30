
import { useProfile } from '@/contexts/profile-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';

export function TransactionHistory() {
  const { profile, loading } = useProfile();
  const isMobile = useIsMobile();

  if (loading || !profile) {
    return (
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">Loading transactions...</p>
        </CardContent>
      </Card>
    );
  }

  // Ensure transactions is an array before sorting
  const transactions = Array.isArray(profile.transactions) ? profile.transactions : [];
  
  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: profile.currency,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <Card className="mt-4">
      <CardHeader className="pb-2">
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className={isMobile ? "h-56" : "h-64"}>
          {sortedTransactions.length > 0 ? (
            <div className="space-y-3">
              {sortedTransactions.map((transaction) => (
                <div 
                  key={transaction.id} 
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex-1 min-w-0 mr-2">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge variant={transaction.type === 'topup' ? 'default' : 'secondary'} className="whitespace-nowrap">
                        {transaction.type === 'topup' ? 'Top-up' : 'Order'}
                      </Badge>
                      <span className="text-xs text-muted-foreground truncate">
                        {formatDate(transaction.date)}
                      </span>
                    </div>
                    <p className="text-sm font-medium mt-1 truncate">
                      {transaction.id}
                    </p>
                  </div>
                  
                  <div className={`font-medium whitespace-nowrap ${transaction.type === 'topup' ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                    {transaction.type === 'topup' ? '+' : ''}{formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No recent transactions</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
