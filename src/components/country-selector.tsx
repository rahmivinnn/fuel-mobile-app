import { useState, useEffect } from 'react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useCountry } from '@/contexts/country-context';
import { useLocalization } from '@/contexts/localization-context';
import { ChevronDown, Globe } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

interface CountrySelectorProps {
  onCountryChange?: (countryCode: string) => void;
  className?: string;
}

export function CountrySelector({ onCountryChange, className }: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { countries, selectedCountry, loading, selectCountry } = useCountry();
  const { toast } = useToast();
  
  // Track if this is the initial selection to avoid showing toast on first load
  const [isInitialSelection, setIsInitialSelection] = useState(true);

  const handleSelectCountry = async (countryCode: string) => {
    if (selectedCountry?.code === countryCode) {
      setIsOpen(false);
      return;
    }
    
    try {
      await selectCountry(countryCode);
      
      // Call the onCountryChange callback if provided
      if (onCountryChange) {
        onCountryChange(countryCode);
      }
      
      // Show toast only if this is not the initial selection
      if (!isInitialSelection) {
        toast({
          title: "Country Updated",
          description: "All content has been updated to match your selected country.",
        });
      } else {
        setIsInitialSelection(false);
      }
    } catch (error) {
      console.error("Error selecting country:", error);
      toast({
        title: "Error",
        description: "Failed to update country. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsOpen(false);
    }
  };

  // Set initial selection flag to false after first render
  useEffect(() => {
    if (selectedCountry && isInitialSelection) {
      setIsInitialSelection(false);
    }
  }, [selectedCountry]);
  
  if (loading) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <Globe className="h-5 w-5 text-muted-foreground" />
        <Skeleton className="h-6 w-32" />
      </div>
    );
  }
  
  // Ensure countries is an array before mapping
  const countryList = Array.isArray(countries) ? countries : [];

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={`flex items-center space-x-1 ${className}`}>
          <Globe className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">
            {selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : 'Select Country'}
          </span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="start" className="w-[200px]">
        {countryList.map((country) => (
          <DropdownMenuItem
            key={country.code}
            className={`flex items-center ${selectedCountry?.code === country.code ? 'bg-accent' : ''}`}
            onClick={() => handleSelectCountry(country.code)}
          >
            <span className="mr-2">{country.flag}</span>
            {country.name}
            <span className="ml-auto text-xs text-muted-foreground">{country.currency}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
