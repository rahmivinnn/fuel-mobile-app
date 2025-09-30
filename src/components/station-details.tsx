
import React from "react";
import { Star, MapPin, Clock, Wifi, Utensils, Fuel } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";

interface StationService {
  name: string;
  available: boolean;
  icon: React.ReactNode;
}

export interface StationDetailsProps {
  station: {
    id: string;
    name: string;
    distance: string;
    rating: number;
    price: number;
    currency: string;
    currencySymbol: string;
    location: { lat: number; lng: number };
    openingHours?: string;
    services?: StationService[];
    fuelTypes?: {
      name: string;
      price: number;
      available: boolean;
    }[];
  };
  onOrderFuel: () => void;
  currencySymbol: string;
  onNavigate?: () => void;
}

export function StationDetails({ 
  station, 
  onOrderFuel, 
  currencySymbol,
  onNavigate 
}: StationDetailsProps) {
  const isMobile = useIsMobile();
  
  // Default services if not provided
  const services = station.services || [
    { name: "Restrooms", available: Math.random() > 0.2, icon: <Utensils className="h-4 w-4" /> },
    { name: "WiFi", available: Math.random() > 0.4, icon: <Wifi className="h-4 w-4" /> },
    { name: "24/7 Service", available: Math.random() > 0.3, icon: <Clock className="h-4 w-4" /> },
    { name: "EV Charging", available: Math.random() > 0.7, icon: <Fuel className="h-4 w-4" /> }
  ];

  // Default opening hours if not provided
  const openingHours = station.openingHours || "07:00 - 22:00";

  return (
    <Card className="w-full animate-fade-in border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="flex justify-between items-center">
          <span className="truncate mr-2">{station.name}</span>
          <div className="flex items-center text-amber-500 flex-shrink-0">
            <Star className="h-4 w-4 fill-current mr-1" />
            <span className="font-medium">{station.rating}</span>
          </div>
        </CardTitle>
        <div className="text-sm text-muted-foreground flex items-center">
          <MapPin className="h-3.5 w-3.5 mr-1 flex-shrink-0" />
          <span>{station.distance}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-sm font-medium mb-2">Opening Hours</div>
          <div className="text-sm flex items-center">
            <Clock className="h-3.5 w-3.5 mr-1 text-muted-foreground flex-shrink-0" />
            {openingHours}
          </div>
        </div>
        
        <div>
          <div className="text-sm font-medium mb-2">Fuel Prices</div>
          <div className="grid grid-cols-2 gap-2">
            {(station.fuelTypes || [{ name: "Regular", price: station.price, available: true }]).map((fuel, index) => (
              <div 
                key={index}
                className={`p-2 border rounded-md text-sm ${fuel.available ? 'bg-secondary/20' : 'bg-muted opacity-60'}`}
              >
                <div className="font-medium truncate">{fuel.name}</div>
                <div className={`${fuel.available ? 'text-primary' : 'text-muted-foreground'} font-medium truncate`}>
                  {currencySymbol}{typeof fuel.price === 'number' 
                    ? new Intl.NumberFormat('id-ID').format(fuel.price) 
                    : 'N/A'}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <div className="text-sm font-medium mb-2">Services</div>
          <div className="flex flex-wrap gap-2">
            {services.map((service, index) => (
              isMobile ? (
                <Badge 
                  key={index}
                  variant={service.available ? "secondary" : "outline"} 
                  className={`${!service.available && 'opacity-50'}`}
                >
                  <span className="mr-1">{service.icon}</span>
                  {service.name}
                </Badge>
              ) : (
                <TooltipProvider key={index}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Badge 
                        variant={service.available ? "secondary" : "outline"} 
                        className={`cursor-help ${!service.available && 'opacity-50'}`}
                      >
                        <span className="mr-1">{service.icon}</span>
                        {service.name}
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{service.available ? `${service.name} Available` : `${service.name} Not Available`}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )
            ))}
          </div>
        </div>
        
        <div className="flex flex-col space-y-2">
          <Button 
            className="w-full rounded-xl btn-gradient"
            onClick={onOrderFuel}
            size="lg"
          >
            Order Fuel
          </Button>
          
          {onNavigate && (
            <Button 
              variant="outline" 
              className="w-full rounded-xl"
              size="lg"
              onClick={onNavigate}
            >
              Navigate to Station
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
