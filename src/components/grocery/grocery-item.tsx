
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface GroceryItemProps {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stockLevel: "high" | "medium" | "low" | "out";
  currency: string;
  currencySymbol: string;
  onAddToCart: () => void;
}

export function GroceryItem({ 
  name, 
  description, 
  price, 
  imageUrl, 
  category,
  stockLevel,
  currencySymbol,
  onAddToCart
}: GroceryItemProps) {
  // Format price according to the current locale
  const formattedPrice = new Intl.NumberFormat('id-ID').format(price);
  
  const stockColor = {
    high: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    low: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    out: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
  };
  
  const stockText = {
    high: "In Stock",
    medium: "Limited Stock",
    low: "Low Stock",
    out: "Out of Stock"
  };

  return (
    <Card className="overflow-hidden h-full flex flex-col transition-all duration-200 hover:shadow-md hover:border-primary/30">
      <div className="relative pt-[60%] overflow-hidden bg-muted">
        <img 
          src={imageUrl || "/placeholder.svg"} 
          alt={name} 
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder.svg";
          }}
        />
        <Badge className="absolute top-2 right-2">
          {category}
        </Badge>
      </div>
      
      <CardContent className="p-3 flex flex-col flex-grow">
        <div className="mb-1">
          <h3 className="font-medium text-sm line-clamp-1">{name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 h-8">{description}</p>
        </div>
        
        <div className="mt-auto pt-2 flex items-center justify-between">
          <div>
            <div className="font-bold text-sm">
              {currencySymbol}{formattedPrice}
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge variant="outline" className={`text-xs ${stockColor[stockLevel]} mt-1`}>
                    {stockText[stockLevel]}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {stockLevel === "out" ? "Currently unavailable" : 
                     stockLevel === "low" ? "Only a few left" :
                     stockLevel === "medium" ? "Selling quickly" :
                     "Plenty available"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          
          <Button 
            size="sm" 
            disabled={stockLevel === "out"}
            onClick={onAddToCart}
            className="h-8"
            variant={stockLevel === "out" ? "ghost" : "default"}
          >
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
