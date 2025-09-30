
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface CompleteOrderReviewProps {
  onComplete: (rating: number, tip: number) => void;
  currencySymbol: string;
}

export function CompleteOrderReview({ onComplete, currencySymbol }: CompleteOrderReviewProps) {
  const [rating, setRating] = useState(0);
  const [tip, setTip] = useState(0);
  const tipOptions = [0, 1, 2, 5, 10, 20];

  return (
    <div className="rounded-xl bg-secondary/20 p-6 shadow-lg flex flex-col items-center w-full max-w-md mx-auto">
      <h3 className="font-semibold text-lg mb-2">Review & Tip</h3>
      <div className="flex space-x-2 my-2">
        {[1,2,3,4,5].map(star => (
          <button
            key={star}
            className={`rounded-full w-10 h-10 flex items-center justify-center ${rating >= star ? "bg-amber-200 text-amber-600" : "bg-secondary text-muted-foreground"}`}
            onClick={() => setRating(star)}
            aria-label={`Give ${star} star`}
            type="button"
          >
            <Star className="h-6 w-6" fill={rating >= star ? "currentColor" : "none"} />
          </button>
        ))}
      </div>
      <div className="my-2 w-full">
        <span className="font-medium">Tip your FuelFriend?</span>
        <div className="flex flex-wrap gap-2 mt-1">
          {tipOptions.map(val =>
            <Button
              key={val}
              type="button"
              size="sm"
              variant={tip === val ? "default" : "outline"}
              className="w-20"
              onClick={() => setTip(val)}
            >
              {val === 0 ? "No Tip" : `${currencySymbol}${val}`}
            </Button>
          )}
          <input
            type="number"
            min={0}
            placeholder="Custom"
            className="border rounded px-2 w-20 ml-1"
            value={tip > 20 ? tip : ""}
            onChange={e => setTip(Number(e.target.value))}
          />
        </div>
      </div>
      <Button
        className="w-full mt-4"
        disabled={rating === 0}
        onClick={() => onComplete(rating, tip)}
      >
        Mark as Complete
      </Button>
    </div>
  );
}
