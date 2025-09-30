
import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Utensils, Star, Clock } from "lucide-react";

interface GroceryCategoriesProps {
  categories: {
    id: string;
    name: string;
    icon?: React.ReactNode;
  }[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

// Default grocery categories for convenience stores
export const DEFAULT_GROCERY_CATEGORIES = [
  { id: "snacks", name: "Snacks", icon: <img src="/grocery/snacks.svg" className="w-4 h-4 mr-2" /> },
  { id: "drinks", name: "Drinks", icon: <img src="/grocery/drinks.svg" className="w-4 h-4 mr-2" /> },
  { id: "instant-food", name: "Instant Food", icon: <img src="/grocery/instant-food.svg" className="w-4 h-4 mr-2" /> },
  { id: "toiletries", name: "Toiletries", icon: <img src="/grocery/toiletries.svg" className="w-4 h-4 mr-2" /> },
  { id: "medicines", name: "Medicines", icon: <img src="/grocery/medicines.svg" className="w-4 h-4 mr-2" /> },
  { id: "baby-products", name: "Baby Products", icon: <img src="/grocery/baby-products.svg" className="w-4 h-4 mr-2" /> },
  { id: "cleaning", name: "Cleaning", icon: <img src="/grocery/cleaning.svg" className="w-4 h-4 mr-2" /> },
  { id: "pet-food", name: "Pet Food", icon: <img src="/grocery/pet-food.svg" className="w-4 h-4 mr-2" /> },
  { id: "stationery", name: "Stationery", icon: <img src="/grocery/stationery.svg" className="w-4 h-4 mr-2" /> },
  { id: "electronics", name: "Electronics", icon: <img src="/grocery/electronics.svg" className="w-4 h-4 mr-2" /> },
  { id: "promotions", name: "Promotions", icon: <img src="/grocery/promotions.svg" className="w-4 h-4 mr-2" /> },
  { id: "new-arrivals", name: "New Arrivals", icon: <img src="/grocery/new-arrivals.svg" className="w-4 h-4 mr-2" /> }
];

export function GroceryCategories({
  categories = DEFAULT_GROCERY_CATEGORIES,
  selectedCategory,
  onSelectCategory
}: GroceryCategoriesProps) {
  return (
    <ScrollArea className="pb-2 w-full">
      <div className="flex space-x-2 p-1">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => onSelectCategory(category.id)}
            className="whitespace-nowrap h-9 rounded-full transition-all"
          >
            {category.icon}
            {category.name}
          </Button>
        ))}
      </div>
    </ScrollArea>
  );
}
