import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, ArrowLeft, Loader2, Tag, ShoppingBag, Fuel, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { FuelTypeSelector } from "./order/fuel-type-selector";
import { QuantitySelector } from "./order/quantity-selector";
import { OrderSummary } from "./order/order-summary";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useFuelData } from "@/hooks/use-fuel-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AgentSelector } from "./order/agent-selector";
import { useLocalization } from "@/contexts/localization-context";
import { useCountry } from "@/contexts/country-context";
import { CountrySelector } from "@/components/country-selector";
import { PaymentMethodSelector } from "./order/payment-method-selector";
import { GroceryItemCard } from "./order/grocery-item-card";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { RouteMapToStation } from "./RouteMapToStation";
import { CompleteOrderReview } from "./complete-order-review";

// Interface for payment methods
interface PaymentMethod {
  id: string;
  name: string;
  description?: string;
  requiresVerification?: boolean;
}

// Define payment methods for different countries
const getPaymentMethods = (countryCode: string): PaymentMethod[] => {
  const paymentMethodsByCountry: Record<string, PaymentMethod[]> = {
    // Indonesia
    "ID": [
      { id: "gopay", name: "GoPay", description: "Pay using GoPay e-wallet", requiresVerification: true },
      { id: "ovo", name: "OVO", description: "Pay using OVO e-wallet", requiresVerification: true },
      { id: "dana", name: "DANA", description: "Pay using DANA e-wallet", requiresVerification: true },
      { id: "bca", name: "Bank Transfer (BCA)", description: "Direct bank transfer", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // United States
    "US": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "paypal", name: "PayPal", description: "Pay using PayPal", requiresVerification: true },
      { id: "venmo", name: "Venmo", description: "Pay using Venmo app", requiresVerification: true },
      { id: "apple", name: "Apple Pay", description: "Pay using Apple Pay", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // United Kingdom
    "GB": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "paypal", name: "PayPal", description: "Pay using PayPal", requiresVerification: true },
      { id: "bank", name: "Bank Transfer", description: "Direct bank transfer", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // France / Europe
    "FR": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "sepa", name: "SEPA Transfer", description: "European bank transfer", requiresVerification: true },
      { id: "paypal", name: "PayPal", description: "Pay using PayPal", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // Australia
    "AU": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "paypal", name: "PayPal", description: "Pay using PayPal", requiresVerification: true },
      { id: "afterpay", name: "AfterPay", description: "Buy now, pay later", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // Singapore
    "SG": [
      { id: "paynow", name: "PayNow", description: "Pay using PayNow", requiresVerification: true },
      { id: "grabpay", name: "GrabPay", description: "Pay using GrabPay", requiresVerification: true },
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // Japan
    "JP": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "konbini", name: "Konbini Payment", description: "Pay at convenience stores", requiresVerification: false },
      { id: "paypay", name: "PayPay", description: "Pay using PayPay", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ],
    // UAE
    "AE": [
      { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
      { id: "apple", name: "Apple Pay", description: "Pay using Apple Pay", requiresVerification: true },
      { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
    ]
  };

  // Default payment methods
  const defaultPaymentMethods: PaymentMethod[] = [
    { id: "card", name: "Credit/Debit Card", description: "Pay using your card", requiresVerification: true },
    { id: "cod", name: "Cash on Delivery", description: "Pay when your fuel arrives" },
  ];

  return paymentMethodsByCountry[countryCode] || defaultPaymentMethods;
};

// Grocery items by country
const getGroceryItems = (countryCode: string) => {
  // Common grocery images that are guaranteed to work - using direct image URLs
  const groceryImages = {
    // Using direct image URLs that are more reliable
    water: "/grocery/water.jpg",
    coffee: "/grocery/coffee.jpg",
    noodles: "/grocery/noodles.jpg",
    snacks: "/grocery/snacks.jpg",
    chips: "/grocery/chips.jpg",
    tea: "/grocery/tea.jpg",
    cookies: "/grocery/cookies.jpg",
    chocolate: "/grocery/chocolate.jpg",
    bread: "/grocery/bread.jpg",
    fruit: "/grocery/fruit.jpg",
    sandwich: "/grocery/sandwich.jpg",
    soda: "/grocery/soda.jpg"
  };

  const groceryItemsByCountry: Record<string, any[]> = {
    "ID": [
      { id: "g1", name: "Mineral Water", price: 5000, image: groceryImages.water, category: "Drinks" },
      { id: "g2", name: "Kopi Sachet", price: 15000, image: groceryImages.coffee, category: "Drinks" },
      { id: "g3", name: "Indomie Goreng", price: 3500, image: groceryImages.noodles, category: "Food" },
      { id: "g4", name: "Chitato", price: 10000, image: groceryImages.chips, category: "Snacks" },
      { id: "g5", name: "Pocky", price: 8500, image: groceryImages.chocolate, category: "Snacks" },
      { id: "g6", name: "Teh Botol", price: 6000, image: groceryImages.tea, category: "Drinks" }
    ],
    "US": [
      { id: "g1", name: "Bottled Water", price: 1.99, image: groceryImages.water, category: "Drinks" },
      { id: "g2", name: "Coffee", price: 3.50, image: groceryImages.coffee, category: "Drinks" },
      { id: "g3", name: "Protein Bar", price: 2.25, image: groceryImages.snacks, category: "Snacks" },
      { id: "g4", name: "Potato Chips", price: 3.99, image: groceryImages.chips, category: "Snacks" },
      { id: "g5", name: "Chocolate Bar", price: 1.75, image: groceryImages.chocolate, category: "Snacks" },
      { id: "g6", name: "Soda", price: 1.50, image: groceryImages.soda, category: "Drinks" }
    ],
    "GB": [
      { id: "g1", name: "Mineral Water", price: 1.20, image: groceryImages.water, category: "Drinks" },
      { id: "g2", name: "Walkers Crisps", price: 1.50, image: groceryImages.chips, category: "Snacks" },
      { id: "g3", name: "PG Tips Tea", price: 2.75, image: groceryImages.tea, category: "Drinks" },
      { id: "g4", name: "Digestive Biscuits", price: 1.99, image: groceryImages.cookies, category: "Snacks" },
      { id: "g5", name: "Cadbury Chocolate", price: 2.50, image: groceryImages.chocolate, category: "Snacks" },
      { id: "g6", name: "Sandwich", price: 3.99, image: groceryImages.sandwich, category: "Food" }
    ],
    "DE": [
      { id: "g1", name: "Mineralwasser", price: 1.20, image: groceryImages.water, category: "Getränke" },
      { id: "g2", name: "Kaffee", price: 3.50, image: groceryImages.coffee, category: "Getränke" },
      { id: "g3", name: "Brezel", price: 1.75, image: groceryImages.bread, category: "Essen" },
      { id: "g4", name: "Schokolade", price: 2.50, image: groceryImages.chocolate, category: "Snacks" },
      { id: "g5", name: "Kartoffelchips", price: 1.99, image: groceryImages.chips, category: "Snacks" },
      { id: "g6", name: "Obst", price: 2.99, image: groceryImages.fruit, category: "Essen" }
    ],
    "JP": [
      { id: "g1", name: "ミネラルウォーター", price: 150, image: groceryImages.water, category: "飲料" },
      { id: "g2", name: "コーヒー", price: 280, image: groceryImages.coffee, category: "飲料" },
      { id: "g3", name: "インスタントラーメン", price: 200, image: groceryImages.noodles, category: "食品" },
      { id: "g4", name: "ポテトチップス", price: 180, image: groceryImages.chips, category: "スナック" },
      { id: "g5", name: "チョコレート", price: 220, image: groceryImages.chocolate, category: "スナック" },
      { id: "g6", name: "お茶", price: 160, image: groceryImages.tea, category: "飲料" }
    ]
  };

  // Default grocery items
  const defaultGroceryItems = [
    { id: "g1", name: "Water", price: 2, image: groceryImages.water, category: "Drinks" },
    { id: "g2", name: "Snacks", price: 3, image: groceryImages.snacks, category: "Snacks" },
    { id: "g3", name: "Coffee", price: 4, image: groceryImages.coffee, category: "Drinks" },
    { id: "g4", name: "Sandwich", price: 5, image: groceryImages.sandwich, category: "Food" },
    { id: "g5", name: "Chocolate", price: 3.5, image: groceryImages.chocolate, category: "Snacks" },
    { id: "g6", name: "Soda", price: 2.5, image: groceryImages.soda, category: "Drinks" }
  ];

  return groceryItemsByCountry[countryCode] || defaultGroceryItems;
};

export function OrderScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { selectedCountry, countries } = useCountry();
  const { localization, formatCurrency, translate, getPromotions } = useLocalization();

  // Get station from navigation state or use a default
  const station = location.state?.station || {
    id: "default",
    name: "Default Fuel Station",
    distance: "2.0 km"
  };

  // Get currency info from navigation state or use default
  const currencyInfo = location.state?.currencyInfo || {
    code: selectedCountry?.currency || "USD",
    symbol: getCurrencySymbol(selectedCountry?.currency || "USD"),
    rate: getDefaultExchangeRate(selectedCountry?.currency || "USD")
  };

  // Helper function to get currency symbol
  function getCurrencySymbol(code: string): string {
    const symbols: Record<string, string> = {
      'USD': '$',
      'IDR': 'Rp',
      'EUR': '€',
      'GBP': '£',
      'JPY': '¥',
      'AUD': 'A$',
      'SGD': 'S$',
      'MYR': 'RM',
      'CNY': '¥',
      'RUB': '₽'
    };
    return symbols[code] || '$';
  }

  // Helper function to get default exchange rate (relative to USD)
  function getDefaultExchangeRate(code: string): number {
    const rates: Record<string, number> = {
      'USD': 1,
      'IDR': 15600,
      'EUR': 0.92,
      'GBP': 0.78,
      'JPY': 150,
      'AUD': 1.51,
      'SGD': 1.35,
      'MYR': 4.65,
      'CNY': 7.25,
      'RUB': 92.5
    };
    return rates[code] || 1;
  }

  // Get country code from currency info or default to selected country
  const countryCode = location.state?.countryCode || selectedCountry?.code || "ID";

  // Pass the currency code to useFuelData
  const {
    fuelTypes,
    selectedFuelType,
    setSelectedFuelType,
    isLoading: loadingFuelPrices,
    agents,
    selectedAgentId,
    setSelectedAgentId
  } = useFuelData(currencyInfo.code);

  // State for order
  const [quantity, setQuantity] = useState<number>(5);
  const [deliveryTime, setDeliveryTime] = useState<string>("now");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showQRVerification, setShowQRVerification] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [activeTab, setActiveTab] = useState("fuel");
  const [showPromotions, setShowPromotions] = useState(false);
  const [showRouteMap, setShowRouteMap] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [showReview, setShowReview] = useState(false);

  // State for grocery items
  const [groceryItems, setGroceryItems] = useState<any[]>([]);
  const [selectedGroceries, setSelectedGroceries] = useState<{id: string, quantity: number}[]>([]);

  // Get country-specific promotions
  const promotions = getPromotions();

  // Effect to load payment methods and grocery items based on country
  useEffect(() => {
    // Update countryCode when selectedCountry changes
    const newCountryCode = selectedCountry?.code || countryCode;

    // Get payment methods for the country
    const availablePaymentMethods = getPaymentMethods(newCountryCode);
    if (availablePaymentMethods.length > 0) {
      setPaymentMethod(availablePaymentMethods[0].id);
    }

    // Load grocery items for the country
    setGroceryItems(getGroceryItems(newCountryCode));

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [countryCode, selectedCountry]);

  const selectedFuel = fuelTypes.find(fuel => fuel.id === selectedFuelType);
  const fuelPrice = selectedFuel ? selectedFuel.price * quantity : 0;

  // Calculate grocery total
  const grocerySubtotal = selectedGroceries.reduce((total, item) => {
    const groceryItem = groceryItems.find(g => g.id === item.id);
    return total + (groceryItem ? groceryItem.price * item.quantity : 0);
  }, 0);
  const convenienceFee = grocerySubtotal > 0 ? 0.10 * grocerySubtotal : 0;

  // Adjust delivery fee based on currency
  const getDeliveryFee = () => {
    // Base delivery fee in USD
    const baseDeliveryFeeUSD = 2;

    // Convert to the appropriate currency
    switch (currencyInfo.code) {
      case 'USD':
        return baseDeliveryFeeUSD;
      case 'GBP':
        return baseDeliveryFeeUSD * 0.78;
      case 'EUR':
        return baseDeliveryFeeUSD * 0.92;
      case 'AUD':
        return baseDeliveryFeeUSD * 1.51;
      case 'SGD':
        return baseDeliveryFeeUSD * 1.35;
      case 'JPY':
        return baseDeliveryFeeUSD * 150;
      case 'MYR':
        return baseDeliveryFeeUSD * 4.65;
      case 'CNY':
        return baseDeliveryFeeUSD * 7.25;
      case 'RUB':
        return baseDeliveryFeeUSD * 92.5;
      case 'IDR':
        return baseDeliveryFeeUSD * 15600;
      default:
        // Convert using the rate if available
        return baseDeliveryFeeUSD * (currencyInfo.rate || 1);
    }
  };

  const deliveryFee = getDeliveryFee();
  const totalPrice = activeTab === "fuel" ? fuelPrice + deliveryFee :
                    activeTab === "grocery" ? grocerySubtotal + deliveryFee + convenienceFee :
                    fuelPrice + grocerySubtotal + deliveryFee + convenienceFee;

  // Format price for display (without currency symbol)
  const formatPrice = (price: number) => {
    // Use the localization context's formatCurrency function
    if (formatCurrency) {
      const formatted = formatCurrency(price);
      // Extract just the number part (remove currency symbol)
      return formatted.replace(/[^\d.,]/g, '');
    }

    // Fallback formatting based on currency code
    const formatter = new Intl.NumberFormat(
      currencyInfo.code === 'IDR' ? 'id-ID' : 'en-US',
      {
        minimumFractionDigits: ['JPY', 'IDR'].includes(currencyInfo.code) ? 0 : 2,
        maximumFractionDigits: ['JPY', 'IDR'].includes(currencyInfo.code) ? 0 : 2
      }
    );
    return formatter.format(price);
  };

  const handleAddGrocery = (itemId: string) => {
    const existingItem = selectedGroceries.find(item => item.id === itemId);

    if (existingItem) {
      setSelectedGroceries(selectedGroceries.map(item =>
        item.id === itemId ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setSelectedGroceries([...selectedGroceries, {id: itemId, quantity: 1}]);
    }
  };

  const handleRemoveGrocery = (itemId: string) => {
    const existingItem = selectedGroceries.find(item => item.id === itemId);

    if (existingItem && existingItem.quantity > 1) {
      setSelectedGroceries(selectedGroceries.map(item =>
        item.id === itemId ? {...item, quantity: item.quantity - 1} : item
      ));
    } else {
      setSelectedGroceries(selectedGroceries.filter(item => item.id !== itemId));
    }
  };

  const handleVerification = () => {
    setShowQRVerification(true);
    // Simulate verification process
    setTimeout(() => {
      setIsVerified(true);
      toast({
        title: "Verification Successful",
        description: "Your identity has been verified. You can now proceed with payment.",
      });
      setShowQRVerification(false);
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAgentId) {
      toast({
        title: "Please select an agent",
        description: "You need to select an agent to deliver your order",
        variant: "destructive"
      });
      return;
    }

    const selectedPaymentMethod = getPaymentMethods(countryCode).find(method => method.id === paymentMethod);

    if (selectedPaymentMethod?.requiresVerification && !isVerified) {
      // If verification is required but not done yet
      handleVerification();
      return;
    }

    setIsSubmitting(true);

    // Create order items
    const orderItems = [];

    // Add fuel if selected
    if (activeTab === "fuel" || activeTab === "both") {
      orderItems.push({
        id: selectedFuelType,
        name: selectedFuel?.name || selectedFuelType,
        price: selectedFuel?.price || 0,
        quantity: quantity,
        type: 'fuel'
      });
    }

    // Add groceries if selected
    if (activeTab === "grocery" || activeTab === "both") {
      selectedGroceries.forEach(item => {
        const groceryItem = groceryItems.find(g => g.id === item.id);
        if (groceryItem) {
          orderItems.push({
            id: groceryItem.id,
            name: groceryItem.name,
            price: groceryItem.price,
            quantity: item.quantity,
            type: 'grocery'
          });
        }
      });
    }

    // Get selected agent or assign otomatis (random)
    let assignedAgent = agents.find(agent => agent.id === selectedAgentId);
    if (!assignedAgent && agents.length > 0) {
      assignedAgent = agents[Math.floor(Math.random() * agents.length)];
    } else if (!assignedAgent) {
      assignedAgent = {
        id: "dummy-agent",
        name: "John Doe",
        rating: 4.8,
        image: "https://i.pravatar.cc/150?u=agent" + Date.now(),
        distance: "N/A",
        available: false,
        eta: undefined,
      };
    }

    // Buat order object
    const order = {
      id: `ORDER-${Date.now()}`,
      station: station.name,
      stationLocation: station.location || { lat: -6.175392, lng: 106.827153 },
      fuelType: activeTab === "grocery" ? null : selectedFuelType,
      quantity: activeTab === "grocery" ? null : quantity,
      deliveryTime,
      paymentMethod,
      totalPrice,
      currency: currencyInfo.code,
      currencySymbol: currencyInfo.symbol,
      status: "preparing", // Updated status for history tracking
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
      items: orderItems,
      agent: assignedAgent
    };

    // Simpan order ke localStorage utk history
    const orders = JSON.parse(localStorage.getItem('fuel-orders') || '[]');
    orders.push({ ...order, convenienceFee });
    localStorage.setItem('fuel-orders', JSON.stringify(orders));

    // Proses selesai order: tampilkan peta route, assign FuelFriend
    setTimeout(() => {
      toast({
        title: "Order Placed Successfully",
        description: "FuelFriend assigned! See your route to the station.",
      });
      setShowRouteMap(true);
      setIsSubmitting(false);
      // Simulasi: setelah user lihat map, bisa klik 'Mark as Complete'
    }, 1200);
  };

  const handleOrderComplete = (rating: number, tip: number) => {
    setOrderCompleted(true);
    setShowReview(false);

    toast({
      title: "Order Marked as Complete",
      description: `Thank you! Your rating ${rating}/5${tip ? ` & tip ${currencyInfo.symbol}${tip}` : ""} has been submitted.`,
    });

    // Simpan review ke localStorage atau proses backend di sini
    // ... (bisa ditambah ke future improvement)
  };

  // Untuk keperluan demo, pakai posisi user static  
  const userLocation = { lat: -6.180392, lng: 106.825153 };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-semibold text-lg">Order</h1>
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              {station.name} • {station.distance}
            </div>
          </div>
        </div>

        {/* Country Selector */}
        <div className="flex items-center">
          <CountrySelector
            onCountryChange={(code) => {
              // When country changes, we need to update the UI
              const country = countries.find(c => c.code === code);
              if (country) {
                // Update currency info
                const newCurrencyInfo = {
                  code: country.currency,
                  symbol: getCurrencySymbol(country.currency),
                  rate: getDefaultExchangeRate(country.currency)
                };

                // Update currency info
                Object.assign(currencyInfo, newCurrencyInfo);

                toast({
                  title: "Country Updated",
                  description: `Content updated for ${country.name} (${country.currency})`,
                });
              }
            }}
          />
        </div>
      </div>

      {/* Order Tabs */}
      <Tabs
        defaultValue="fuel"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full pt-2"
      >
        <TabsList className="w-[90%] mx-auto grid grid-cols-3 rounded-full p-1">
          <TabsTrigger value="fuel" className="rounded-full flex items-center gap-1.5">
            <Fuel className="h-4 w-4" />
            {translate('fuel')}
          </TabsTrigger>
          <TabsTrigger value="grocery" className="rounded-full flex items-center gap-1.5">
            <ShoppingBag className="h-4 w-4" />
            {translate('grocery')}
          </TabsTrigger>
          <TabsTrigger value="both" className="rounded-full flex items-center gap-1.5">
            <Package className="h-4 w-4" />
            {translate('both')}
          </TabsTrigger>
        </TabsList>

        {/* Promotions Button */}
        {promotions.length > 0 && (
          <div className="flex justify-center mt-3">
            <Button
              variant="outline"
              size="sm"
              className="text-primary flex items-center gap-1.5 rounded-full"
              onClick={() => setShowPromotions(!showPromotions)}
            >
              <Tag className="h-4 w-4" />
              {showPromotions ? 'Hide Promotions' : 'Show Promotions'}
            </Button>
          </div>
        )}

        {/* Promotions Display */}
        <AnimatePresence>
          {showPromotions && promotions.length > 0 && (
            <motion.div
              className="px-4 py-3 space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {promotions.map((promo, index) => (
                <motion.div
                  key={index}
                  className="bg-primary/10 rounded-lg p-3 text-sm border border-primary/20"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h4 className="font-medium text-primary">{promo.title}</h4>
                  <p className="text-muted-foreground text-xs mt-1">{promo.description}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Order Form */}
        {loadingFuelPrices ? (
          <div className="p-8 flex flex-col items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading prices for {currencyInfo.code}...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 space-y-6 animate-fade-in">
            {/* Fuel Selection */}
            {(activeTab === "fuel" || activeTab === "both") && (
              <TabsContent value="fuel" className="mt-0">
                <div className="space-y-6">
                  {/* Fuel Type Selection */}
                  <div className="space-y-2">
                    <Label className="flex items-center">
                      <Fuel className="h-4 w-4 mr-2 text-primary" />
                      Select Fuel Type
                    </Label>
                    <FuelTypeSelector
                      fuelTypes={fuelTypes}
                      selectedFuelType={selectedFuelType}
                      setSelectedFuelType={setSelectedFuelType}
                      currencySymbol={currencyInfo.symbol}
                      isLoading={loadingFuelPrices}
                    />
                  </div>

                  {/* Quantity Selection */}
                  <div className="space-y-2">
                    <Label>Quantity (Liters)</Label>
                    <QuantitySelector
                      quantity={quantity}
                      setQuantity={setQuantity}
                      presets={[5, 10, 20]}
                      minQuantity={1}
                      maxQuantity={100}
                    />
                  </div>

                  {/* Combined Order Message */}
                  {activeTab === "both" && (
                    <motion.div
                      className="bg-primary/5 border border-primary/20 rounded-lg p-3 mt-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="text-sm font-medium flex items-center">
                        <Package className="h-4 w-4 mr-2 text-primary" />
                        Combined Order
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        You're creating a combined order with both fuel and grocery items.
                        Scroll down to add grocery items to your order.
                      </p>
                    </motion.div>
                  )}
                </div>
              </TabsContent>
            )}

            {/* Grocery Selection */}
            {(activeTab === "grocery" || activeTab === "both") && (
              <TabsContent value="grocery" className={`mt-0 ${activeTab === "both" ? "pt-4 border-t" : ""}`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center">
                      <ShoppingBag className="h-4 w-4 mr-2 text-primary" />
                      Select Grocery Items
                    </Label>
                    {selectedGroceries.length > 0 && (
                      <Badge variant="outline" className="bg-primary/10 text-primary">
                        {selectedGroceries.reduce((total, item) => total + item.quantity, 0)} items
                      </Badge>
                    )}
                  </div>

                  <div className="relative">
                    <motion.div
                      className="grid grid-cols-2 gap-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ staggerChildren: 0.05 }}
                    >
                      <AnimatePresence>
                        {groceryItems.map((item, index) => {
                          const selectedItem = selectedGroceries.find(g => g.id === item.id);
                          const quantity = selectedItem ? selectedItem.quantity : 0;

                          return (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.05 }}
                              className="h-full"
                            >
                              <GroceryItemCard
                                item={item}
                                quantity={quantity}
                                onAdd={handleAddGrocery}
                                onRemove={handleRemoveGrocery}
                                currencySymbol={currencyInfo.symbol}
                              />
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </motion.div>

                    {/* Empty state */}
                    {groceryItems.length === 0 && (
                      <div className="py-8 text-center">
                        <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                        <h3 className="text-lg font-medium">No grocery items available</h3>
                        <p className="text-sm text-muted-foreground">
                          Try changing your country or check back later
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            )}

            {/* Agent Selection */}
            <div className="space-y-2 pt-4 border-t">
              <Label>Select FuelFriend Agent</Label>
              <p className="text-sm text-muted-foreground mb-3">Choose who will deliver your order</p>
              <AgentSelector
                agents={agents}
                selectedAgentId={selectedAgentId}
                onSelectAgent={setSelectedAgentId}
              />
            </div>

            {/* Common Options */}
            <div className="space-y-6 pt-4">
              {/* Delivery Time */}
              <div className="space-y-2">
                <Label>Delivery Time</Label>
                <Select value={deliveryTime} onValueChange={setDeliveryTime}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select delivery time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">As Soon As Possible</SelectItem>
                    <SelectItem value="1hour">Within 1 Hour</SelectItem>
                    <SelectItem value="scheduled">Schedule for Later</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <PaymentMethodSelector
                  methods={getPaymentMethods(countryCode)}
                  selectedMethod={paymentMethod}
                  onSelectMethod={setPaymentMethod}
                  isVerified={isVerified}
                />
              </div>

              {/* Order Summary */}
              <OrderSummary
                items={[
                  // Add fuel if selected
                  ...(activeTab === "fuel" || activeTab === "both" ?
                    [{ label: `Fuel (${quantity} L)`, amount: fuelPrice }] :
                    []
                  ),
                  // Add groceries if selected
                  ...(activeTab === "grocery" || activeTab === "both" ?
                    [{ label: "Groceries", amount: grocerySubtotal }] :
                    []
                  ),
                  { label: "Delivery Fee", amount: deliveryFee }
                ]}
                total={totalPrice}
                currencySymbol={currencyInfo.symbol}
                currencyCode={currencyInfo.code}
              />

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Button
                  type="submit"
                  className="w-full h-14 rounded-full text-lg font-medium shadow-lg"
                  disabled={isSubmitting || !selectedAgentId ||
                    (activeTab !== "grocery" && (!selectedFuel || selectedFuel.available === false)) ||
                    (activeTab === "grocery" && selectedGroceries.length === 0) ||
                    (activeTab === "both" && selectedGroceries.length === 0 && (!selectedFuel || selectedFuel.available === false))}
                >
                  {isSubmitting ? (
                    <motion.div
                      className="flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing Order...
                    </motion.div>
                  ) : showQRVerification && !isVerified ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      Verifying...
                    </motion.div>
                  ) : (
                    <motion.div
                      className="flex items-center justify-center"
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Place Order • {currencyInfo.symbol === '€' || currencyInfo.symbol === '₽' ?
                        `${formatPrice(totalPrice)} ${currencyInfo.symbol}` :
                        `${currencyInfo.symbol}${formatPrice(totalPrice)}`}
                    </motion.div>
                  )}
                </Button>
              </motion.div>
            </div>
          </form>
        )}
      </Tabs>

      {/* QR Verification Dialog */}
      <Dialog open={showQRVerification && !isVerified} onOpenChange={() => !isVerified && setShowQRVerification(false)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Scan QR Code to Verify</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6">
            <div className="w-48 h-48 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
              {/* Placeholder for QR code */}
              <div className="w-36 h-36 bg-black/80 rounded-lg grid grid-cols-3 grid-rows-3 p-2">
                <div className="border-4 border-white col-span-1 row-span-1 rounded-tl-lg border-r-0 border-b-0"></div>
                <div className="col-span-1 row-span-1"></div>
                <div className="border-4 border-white col-span-1 row-span-1 rounded-tr-lg border-l-0 border-b-0"></div>
                <div className="col-span-1 row-span-1"></div>
                <div className="col-span-1 row-span-1 border-4 border-white"></div>
                <div className="col-span-1 row-span-1"></div>
                <div className="border-4 border-white col-span-1 row-span-1 rounded-bl-lg border-r-0 border-t-0"></div>
                <div className="col-span-1 row-span-1"></div>
                <div className="border-4 border-white col-span-1 row-span-1 rounded-br-lg border-l-0 border-t-0"></div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Scanning QR code to verify your identity...
            </p>
            <Loader2 className="mt-4 h-6 w-6 animate-spin text-primary" />
          </div>
        </DialogContent>
      </Dialog>

      {/* Tambahan setelah order sukses: tampilkan route map ke stasiun */}
      {showRouteMap && !orderCompleted && (
        <div className="p-4 space-y-6 flex flex-col items-center">
          <h2 className="text-lg font-bold mb-2">Go to Station</h2>
          <RouteMapToStation
            userLocation={userLocation}
            stationLocation={station.location || { lat: -6.175392, lng: 106.827153 }}
            stationName={station.name}
          />
          <Button
            size="lg"
            className="w-full max-w-md"
            onClick={() => setShowReview(true)}
          >
            Mark as Complete
          </Button>
        </div>
      )}
      {/* Setelah klik "Mark as Complete", tampilkan dialog review & tip */}
      {showReview && !orderCompleted && (
        <div className="fixed inset-0 flex items-center justify-center z-40 bg-black/40">
          <CompleteOrderReview
            onComplete={handleOrderComplete}
            currencySymbol={currencyInfo.symbol}
          />
        </div>
      )}
      {/* Jika order sudah complete */}
      {orderCompleted && (
        <div className="p-4 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold mb-3">Order Completed!</h2>
          <p className="mb-4">Thank you for using FuelFriendly 🚗</p>
          <Button className="w-full max-w-md" onClick={() => navigate("/home")}>
            Back to Home
          </Button>
        </div>
      )}
    </div>
  );
}
