
import React from "react";

export default function PaymentCanceled() {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col bg-background">
      <div className="p-8 bg-white/70 shadow-lg rounded-xl text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Payment Cancelled</h1>
        <p className="mb-4">Your payment was cancelled. No charges were made.</p>
        <a href="/home" className="text-primary underline">Back to Home</a>
      </div>
    </div>
  );
}
