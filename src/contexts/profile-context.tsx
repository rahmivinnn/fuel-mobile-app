
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getUserProfile, topUpBalance } from '@/services/api';
import { useToast } from '@/hooks/use-toast';

interface Transaction {
  id: string;
  type: 'topup' | 'order';
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  currency: string;
  transactions: Transaction[];
}

interface ProfileContextValue {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  refreshProfile: () => Promise<void>;
  topUp: (amount: number, currency: string) => Promise<boolean>;
  checkBalance: (amount: number) => boolean;
  deductBalance: (amount: number, orderId: string) => Promise<boolean>;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export const useProfile = (): ProfileContextValue => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider = ({ children }: ProfileProviderProps) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const refreshProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to get profile from localStorage first as a backup
      const cachedProfile = localStorage.getItem('user-profile');
      let fallbackProfile = null;

      if (cachedProfile) {
        try {
          fallbackProfile = JSON.parse(cachedProfile);
        } catch (e) {
          console.warn('Failed to parse cached profile:', e);
        }
      }

      // Create default fallback profile if none exists
      if (!fallbackProfile) {
        fallbackProfile = {
          id: 'default-user',
          name: 'Default User',
          email: localStorage.getItem('user-email') || 'user@example.com',
          phone: '+1234567890',
          balance: 500000,
          currency: 'IDR',
          transactions: []
        };
      }

      // Try to get profile from API
      const userData = await getUserProfile();

      // Ensure transactions is always an array
      if (userData && !Array.isArray(userData.transactions)) {
        userData.transactions = [];
      }

      // Save profile to localStorage for future fallback
      localStorage.setItem('user-profile', JSON.stringify(userData));

      setProfile(userData);
    } catch (err) {
      console.error('Error loading profile:', err);
      setError('Failed to load profile data');

      // Use fallback profile from localStorage if available
      const cachedProfile = localStorage.getItem('user-profile');
      if (cachedProfile) {
        try {
          const fallbackProfile = JSON.parse(cachedProfile);
          setProfile(fallbackProfile);
          setError(null); // Clear error since we have a fallback
          console.log('Using cached profile as fallback');
        } catch (e) {
          console.error('Failed to parse cached profile:', e);
          // Create default fallback profile
          setProfile({
            id: 'default-user',
            name: 'Default User',
            email: localStorage.getItem('user-email') || 'user@example.com',
            phone: '+1234567890',
            balance: 500000,
            currency: 'IDR',
            transactions: []
          });
        }
      } else {
        // Create default fallback profile
        setProfile({
          id: 'default-user',
          name: 'Default User',
          email: localStorage.getItem('user-email') || 'user@example.com',
          phone: '+1234567890',
          balance: 500000,
          currency: 'IDR',
          transactions: []
        });

        toast({
          title: "Using Default Profile",
          description: "Failed to load profile data. Using default profile instead.",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, []);

  const topUp = async (amount: number, currency: string): Promise<boolean> => {
    try {
      setLoading(true);
      await topUpBalance(amount, currency);
      await refreshProfile();
      toast({
        title: "Success",
        description: `Successfully topped up ${amount} ${currency}`,
      });
      return true;
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to process top-up. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const checkBalance = (amount: number): boolean => {
    if (!profile) return false;
    return profile.balance >= amount;
  };

  const deductBalance = async (amount: number, orderId: string): Promise<boolean> => {
    if (!checkBalance(amount)) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough balance for this transaction.",
        variant: "destructive",
      });
      return false;
    }

    try {
      // In a real implementation, this would be part of the order API
      // but we simulate it here by refreshing the profile after order
      setProfile(prev => {
        if (!prev) return null;

        const newTransaction: Transaction = {
          id: orderId,
          type: 'order',
          amount: amount,
          date: new Date().toISOString(),
          status: 'completed'
        };

        // Ensure transactions is an array before spreading
        const currentTransactions = Array.isArray(prev.transactions) ? prev.transactions : [];

        return {
          ...prev,
          balance: prev.balance - amount,
          transactions: [newTransaction, ...currentTransactions]
        };
      });

      return true;
    } catch (err) {
      console.error('Error deducting balance:', err);
      toast({
        title: "Error",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      });
      return false;
    }
  };

  const value = {
    profile,
    loading,
    error,
    refreshProfile,
    topUp,
    checkBalance,
    deductBalance
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};
