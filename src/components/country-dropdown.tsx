
import { useState } from 'react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useCountry } from '@/contexts/country-context';
import { ChevronDown, MapPin } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function CountryDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { countries, selectedCountry, loading, selectCountry } = useCountry();

  if (loading) {
    return (
      <div className="flex items-center space-x-2">
        <MapPin className="h-5 w-5 text-muted-foreground" />
        <Skeleton className="h-6 w-32" />
      </div>
    );
  }

  const handleSelectCountry = (countryCode: string) => {
    selectCountry(countryCode);
    setIsOpen(false);
  };
  
  // Ensure countries is an array before mapping
  const countryList = Array.isArray(countries) ? countries : [];

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center space-x-1 px-0">
          <MapPin className="h-5 w-5 text-muted-foreground" />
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
