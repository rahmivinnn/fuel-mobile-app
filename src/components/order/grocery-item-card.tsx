import React, { useState, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useLocalization } from "@/contexts/localization-context";
import { Loader2, ShoppingBag } from "lucide-react";

interface GroceryItemCardProps {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  };
  quantity: number;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  currencySymbol: string;
}

// Reliable placeholder images by category
const PLACEHOLDER_IMAGES = {
  default: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f0f0f0'/%3E%3Cpath d='M30,50 L70,50 M50,30 L50,70' stroke='%23cccccc' stroke-width='4'/%3E%3C/svg%3E",
  Drinks: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e6f7ff'/%3E%3Cpath d='M35,30 L65,30 L60,70 L40,70 Z' stroke='%2399d6ff' fill='%23ccebff' stroke-width='2'/%3E%3C/svg%3E",
  Food: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23fff2e6'/%3E%3Ccircle cx='50' cy='50' r='25' fill='%23ffcc99' stroke='%23ffb366' stroke-width='2'/%3E%3C/svg%3E",
  Snacks: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f9f9f9'/%3E%3Crect x='30' y='30' width='40' height='40' fill='%23f0f0f0' stroke='%23e0e0e0' stroke-width='2'/%3E%3C/svg%3E"
};

export function GroceryItemCard({
  item,
  quantity,
  onAdd,
  onRemove,
  currencySymbol
}: GroceryItemCardProps) {
  const { formatCurrency } = useLocalization();
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>(item.image);

  // Format price using the localization context if available
  const formattedPrice = formatCurrency
    ? formatCurrency(item.price)
    : `${currencySymbol}${new Intl.NumberFormat().format(item.price)}`;

  // Get appropriate placeholder based on category
  const getPlaceholder = () => {
    if (!item.category) return PLACEHOLDER_IMAGES.default;
    return PLACEHOLDER_IMAGES[item.category as keyof typeof PLACEHOLDER_IMAGES] || PLACEHOLDER_IMAGES.default;
  };

  // Preload image to check if it works
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageSrc(item.image);
      setImageLoading(false);
      setImageError(false);
    };
    img.onerror = () => {
      setImageSrc(getPlaceholder());
      setImageLoading(false);
      setImageError(true);
    };
    img.src = item.image;

    // Set a timeout to handle very slow loading images
    const timeout = setTimeout(() => {
      if (imageLoading) {
        setImageSrc(getPlaceholder());
        setImageLoading(false);
        setImageError(true);
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [item.image]);

  return (
    <Card className="overflow-hidden h-full flex flex-col transition-all duration-200 hover:shadow-md">
      <div className="relative pt-[60%] overflow-hidden bg-muted">
        {imageLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <Loader2 className="h-6 w-6 animate-spin text-primary/50" />
          </div>
        ) : imageError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/50">
            <ShoppingBag className="h-8 w-8 text-muted-foreground mb-1" />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-30"
              style={{backgroundImage: `url(${getPlaceholder()})`, backgroundSize: 'cover'}}
            />
          </div>
        ) : null}

        <img
          src={imageSrc}
          alt={item.name}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-all duration-300 hover:scale-105 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
          style={{display: imageError ? 'none' : 'block'}}
        />

        {item.category && (
          <Badge className="absolute top-2 right-2 text-xs z-10">
            {item.category}
          </Badge>
        )}
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <div className="mb-2">
          <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
          <p className="font-bold text-primary text-sm mt-1">{formattedPrice}</p>
        </div>

        <div className="mt-auto">
          {quantity > 0 ? (
            <motion.div
              className="flex items-center justify-between"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => onRemove(item.id)}
              >
                <span className="text-lg font-semibold">-</span>
              </Button>
              <span className="font-medium">{quantity}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => onAdd(item.id)}
              >
                <span className="text-lg font-semibold">+</span>
              </Button>
            </motion.div>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="w-full text-xs h-8 rounded-full"
              onClick={() => onAdd(item.id)}
            >
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
