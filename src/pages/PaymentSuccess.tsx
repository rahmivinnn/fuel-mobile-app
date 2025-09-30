
import React from "react";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col bg-background">
      <div className="p-8 bg-white/70 shadow-lg rounded-xl text-center">
        <h1 className="text-2xl font-bold text-green-600 mb-4">Payment Successful!</h1>
        <p className="mb-4">Thank you for your order. Your payment was successful and your order is being processed.</p>
        <a href="/home" className="text-primary underline">Back to Home</a>
      </div>
    </div>
  );
}
