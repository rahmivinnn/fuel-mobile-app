import React from 'react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

// Payment method icons
import {
  CreditCard,
  Banknote,
  Wallet,
  Building,
  ShoppingBag,
  Phone,
  QrCode,
  Clock
} from "lucide-react";

export interface PaymentMethod {
  id: string;
  name: string;
  description?: string;
  requiresVerification?: boolean;
  icon?: string;
}

interface PaymentMethodSelectorProps {
  methods: PaymentMethod[];
  selectedMethod: string;
  onSelectMethod: (methodId: string) => void;
  isVerified: boolean;
}

// Map payment method IDs to icons
const getPaymentIcon = (methodId: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    // Global payment methods
    card: <CreditCard className="h-5 w-5" />,
    cod: <Banknote className="h-5 w-5" />,
    paypal: <Wallet className="h-5 w-5" />,
    bank: <Building className="h-5 w-5" />,
    apple: <Phone className="h-5 w-5" />,
    
    // Indonesia
    gopay: <QrCode className="h-5 w-5" />,
    ovo: <Wallet className="h-5 w-5" />,
    dana: <Wallet className="h-5 w-5" />,
    bca: <Building className="h-5 w-5" />,
    
    // US
    venmo: <Phone className="h-5 w-5" />,
    
    // Europe
    sepa: <Building className="h-5 w-5" />,
    
    // Australia
    afterpay: <Clock className="h-5 w-5" />,
    
    // Singapore
    paynow: <QrCode className="h-5 w-5" />,
    grabpay: <ShoppingBag className="h-5 w-5" />,
    
    // Japan
    konbini: <ShoppingBag className="h-5 w-5" />,
    paypay: <QrCode className="h-5 w-5" />,
  };
  
  return iconMap[methodId] || <CreditCard className="h-5 w-5" />;
};

export function PaymentMethodSelector({ 
  methods, 
  selectedMethod, 
  onSelectMethod,
  isVerified 
}: PaymentMethodSelectorProps) {
  return (
    <RadioGroup 
      value={selectedMethod} 
      onValueChange={onSelectMethod}
      className="space-y-3"
    >
      {methods.map(method => (
        <TooltipProvider key={method.id}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div 
                className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all duration-200 ${
                  selectedMethod === method.id 
                    ? 'border-primary bg-primary/5' 
                    : 'hover:border-primary/50 hover:bg-secondary/50'
                }`}
                onClick={() => onSelectMethod(method.id)}
              >
                <RadioGroupItem value={method.id} id={`payment-${method.id}`} className="mr-3" />
                
                <div className="flex items-center flex-1">
                  <div className={`mr-3 text-${selectedMethod === method.id ? 'primary' : 'muted-foreground'}`}>
                    {getPaymentIcon(method.id)}
                  </div>
                  
                  <div className="flex-1">
                    <Label htmlFor={`payment-${method.id}`} className="cursor-pointer font-medium">
                      {method.name}
                    </Label>
                    {method.description && (
                      <p className="text-xs text-muted-foreground">{method.description}</p>
                    )}
                  </div>
                  
                  {method.requiresVerification && (
                    <>
                      {isVerified ? (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-200">
                            Verified
                          </Badge>
                        </motion.div>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-200">
                          Needs Verification
                        </Badge>
                      )}
                    </>
                  )}
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{method.description || method.name}</p>
              {method.requiresVerification && (
                <p className="text-xs mt-1">
                  {isVerified 
                    ? "Your identity has been verified" 
                    : "Requires identity verification"}
                </p>
              )}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ))}
    </RadioGroup>
  );
}
