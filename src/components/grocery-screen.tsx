import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Search,
  ShoppingCart,
  Loader2,
  Filter,
  Calendar,
  Fuel
} from "lucide-react";
import { GroceryCategories, DEFAULT_GROCERY_CATEGORIES } from "./grocery/grocery-categories";
import { GroceryItem } from "./grocery/grocery-item";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import { CartItem } from "./grocery/cart-item";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useFuelData } from "@/hooks/use-fuel-data";
import { createClient } from '@supabase/supabase-js'; 

// Mock grocery data (in a real app this would come from an API)
const GROCERY_ITEMS = [
  {
    id: "1",
    name: "Lay's Classic Potato Chips",
    description: "Original flavor potato chips, crispy and salty.",
    price: 12000,
    imageUrl: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?q=80&w=300",
    category: "snacks",
    stockLevel: "high" as const
  },
  {
    id: "2",
    name: "Coca-Cola",
    description: "Classic carbonated soft drink, 500ml bottle.",
    price: 8000,
    imageUrl: "https://images.unsplash.com/photo-1629203432180-71acb9896704?q=80&w=300",
    category: "drinks",
    stockLevel: "high" as const
  },
  {
    id: "3",
    name: "Indomie Instant Noodles",
    description: "Mi goreng flavor, ready in 3 minutes.",
    price: 3500,
    imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=300",
    category: "instant-food",
    stockLevel: "high" as const
  },
  {
    id: "4",
    name: "Colgate Toothpaste",
    description: "Total clean mint flavor, 100g tube.",
    price: 15000,
    imageUrl: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=300",
    category: "toiletries",
    stockLevel: "medium" as const
  },
  {
    id: "5",
    name: "Panadol Extra",
    description: "Pain reliever and fever reducer, 10 tablets.",
    price: 12500,
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=300",
    category: "medicines",
    stockLevel: "low" as const
  },
  {
    id: "6",
    name: "Pampers Baby Diapers",
    description: "Size 3, pack of 34 diapers.",
    price: 85000,
    imageUrl: "https://images.unsplash.com/photo-1607582544416-bf17b4624191?q=80&w=300",
    category: "baby-products",
    stockLevel: "high" as const
  },
  {
    id: "7",
    name: "Sunlight Dishwashing Liquid",
    description: "Lemon scent, 800ml bottle.",
    price: 20000,
    imageUrl: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=300",
    category: "cleaning",
    stockLevel: "medium" as const
  },
  {
    id: "8",
    name: "Pedigree Dog Food",
    description: "Adult complete nutrition, 1.5kg bag.",
    price: 60000,
    imageUrl: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=300",
    category: "pet-food",
    stockLevel: "high" as const
  },
  {
    id: "9",
    name: "Pilot G2 Pen",
    description: "Black gel ink, 0.7mm, pack of 2.",
    price: 15000,
    imageUrl: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=300",
    category: "stationery",
    stockLevel: "low" as const
  },
  {
    id: "10",
    name: "USB Phone Charger",
    description: "Fast charging, 2.1A output.",
    price: 35000,
    imageUrl: "https://images.unsplash.com/photo-1583863788344-7befb193a6cd?q=80&w=300",
    category: "electronics",
    stockLevel: "out" as const
  },
  {
    id: "11",
    name: "Kit Kat Chocolate",
    description: "Milk chocolate covered wafer bars, 4-finger pack.",
    price: 10000,
    imageUrl: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=300",
    category: "snacks",
    stockLevel: "high" as const
  },
  {
    id: "12",
    name: "Pocari Sweat",
    description: "Ion supply drink, 500ml bottle.",
    price: 9000,
    imageUrl: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=300",
    category: "drinks",
    stockLevel: "medium" as const
  },
  {
    id: "13",
    name: "Fresh Milk",
    description: "Local farm fresh milk, 1L carton.",
    price: 18000,
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=300",
    category: "dairy",
    stockLevel: "high" as const
  },
  {
    id: "14",
    name: "Eggs",
    description: "Farm fresh eggs, pack of 12.",
    price: 25000,
    imageUrl: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?q=80&w=300",
    category: "dairy",
    stockLevel: "high" as const
  },
  {
    id: "15",
    name: "White Bread",
    description: "Soft white sandwich bread, 500g loaf.",
    price: 12000,
    imageUrl: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=300",
    category: "bakery",
    stockLevel: "medium" as const
  },
  {
    id: "16",
    name: "Chicken Breast",
    description: "Boneless, skinless chicken breast, 500g pack.",
    price: 45000,
    imageUrl: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=300",
    category: "meat",
    stockLevel: "medium" as const
  },
  {
    id: "17",
    name: "Rice",
    description: "Premium white rice, 1kg bag.",
    price: 22000,
    imageUrl: "https://images.unsplash.com/photo-1568347355280-d21d286286a1?q=80&w=300",
    category: "staples",
    stockLevel: "high" as const
  },
  {
    id: "18",
    name: "Bananas",
    description: "Fresh bananas, bunch of 6.",
    price: 15000,
    imageUrl: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=300",
    category: "fruits",
    stockLevel: "high" as const
  },
  {
    id: "19",
    name: "Tomatoes",
    description: "Vine-ripened tomatoes, 500g pack.",
    price: 12000,
    imageUrl: "https://images.unsplash.com/photo-1561136594-7f68413baa99?q=80&w=300",
    category: "vegetables",
    stockLevel: "medium" as const
  },
  {
    id: "20",
    name: "Toilet Paper",
    description: "Soft toilet paper, pack of 12 rolls.",
    price: 55000,
    imageUrl: "https://images.unsplash.com/photo-1583251633146-d0c6c036187d?q=80&w=300",
    category: "household",
    stockLevel: "low" as const
  },
  {
    id: "21",
    name: "Dish Soap",
    description: "Lemon scented dish soap, 500ml bottle.",
    price: 18000,
    imageUrl: "https://images.unsplash.com/photo-1622480916113-9056f13a7784?q=80&w=300",
    category: "cleaning",
    stockLevel: "high" as const
  },
  {
    id: "22",
    name: "Toothpaste",
    description: "Mint flavored toothpaste, 100g tube.",
    price: 15000,
    imageUrl: "https://images.unsplash.com/photo-1559591937-abc3ae40cf86?q=80&w=300",
    category: "toiletries",
    stockLevel: "medium" as const
  },
  {
    id: "23",
    name: "Shampoo",
    description: "Moisturizing shampoo, 350ml bottle.",
    price: 35000,
    imageUrl: "https://images.unsplash.com/photo-1614806687007-2215a9db3b1c?q=80&w=300",
    category: "toiletries",
    stockLevel: "high" as const
  },
  {
    id: "24",
    name: "Apples",
    description: "Fresh red apples, pack of 6.",
    price: 28000,
    imageUrl: "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?q=80&w=300",
    category: "fruits",
    stockLevel: "medium" as const
  }
];

// Extended grocery categories
const EXTENDED_GROCERY_CATEGORIES = [
  { id: "all", name: "All Items", icon: <img src="/grocery/all.svg" className="w-4 h-4 mr-2" /> },
  ...DEFAULT_GROCERY_CATEGORIES,
  { id: "fruits", name: "Fruits", icon: <img src="/grocery/fruits.svg" className="w-4 h-4 mr-2" /> },
  { id: "vegetables", name: "Vegetables", icon: <img src="/grocery/vegetables.svg" className="w-4 h-4 mr-2" /> },
  { id: "dairy", name: "Dairy", icon: <img src="/grocery/dairy.svg" className="w-4 h-4 mr-2" /> },
  { id: "bakery", name: "Bakery", icon: <img src="/grocery/bakery.svg" className="w-4 h-4 mr-2" /> },
  { id: "meat", name: "Meat", icon: <img src="/grocery/meat.svg" className="w-4 h-4 mr-2" /> },
  { id: "staples", name: "Staples", icon: <img src="/grocery/staples.svg" className="w-4 h-4 mr-2" /> }
];

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: 'grocery' | 'fuel';
}

export function GroceryScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Get the currency info from the location state or use default
  const currencyInfo = location.state?.currencyInfo || {
    code: "IDR",
    symbol: "Rp",
    rate: 15000
  };

  // Get fuel data from hook with the currency code
  const { fuelTypes, selectedFuelType, setSelectedFuelType, isLoading: fuelLoading } = useFuelData(currencyInfo.code);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState(GROCERY_ITEMS);
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [pickupDate, setPickupDate] = useState<Date | undefined>(undefined);
  const [paymentMethod, setPaymentMethod] = useState("qr");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [fuelQuantity, setFuelQuantity] = useState(5); // Default fuel quantity
  const [stripeLoading, setStripeLoading] = useState(false);

  // Setup Supabase client
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  // Calculate total items in cart
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter items based on selected category and search query
  useEffect(() => {
    let items = GROCERY_ITEMS;

    // Filter by category if not "all"
    if (selectedCategory !== "all") {
      items = items.filter(item => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }

    setFilteredItems(items);
  }, [selectedCategory, searchQuery]);

  const handleAddToCart = (itemId: string) => {
    const groceryItem = GROCERY_ITEMS.find(item => item.id === itemId);

    if (!groceryItem) return;

    // Check if item is already in cart
    const existingCartItem = cartItems.find(item => item.id === itemId && item.type === 'grocery');

    if (existingCartItem) {
      // Increase quantity
      setCartItems(cartItems.map(item =>
        (item.id === itemId && item.type === 'grocery')
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new item to cart
      setCartItems([...cartItems, {
        id: itemId,
        name: groceryItem.name,
        price: adjustPriceForCurrency(groceryItem.price),
        quantity: 1,
        type: 'grocery'
      }]);
    }

    // Show toast notification
    toast({
      title: "Added to cart",
      description: `${groceryItem.name} has been added to your cart.`,
      duration: 2000,
    });
  };

  const handleAddFuelToCart = () => {
    const fuelItem = fuelTypes.find(fuel => fuel.id === selectedFuelType);

    if (!fuelItem) return;

    // Check if fuel is already in cart
    const existingFuelItem = cartItems.find(item => item.type === 'fuel');

    if (existingFuelItem) {
      // Replace existing fuel item
      setCartItems(cartItems.map(item =>
        item.type === 'fuel'
          ? {
              id: fuelItem.id,
              name: `${fuelItem.name} Fuel`,
              price: fuelItem.price,
              quantity: fuelQuantity,
              type: 'fuel'
            }
          : item
      ));
    } else {
      // Add new fuel item
      setCartItems([...cartItems, {
        id: fuelItem.id,
        name: `${fuelItem.name} Fuel`,
        price: fuelItem.price,
        quantity: fuelQuantity,
        type: 'fuel'
      }]);
    }

    // Show toast notification
    toast({
      title: "Added to cart",
      description: `${fuelItem.name} Fuel has been added to your cart.`,
      duration: 2000,
    });
  };

  const handleUpdateItemQuantity = (itemId: string, type: 'grocery' | 'fuel', newQuantity: number) => {
    if (newQuantity <= 0) {
      // Remove item if quantity is zero or less
      setCartItems(cartItems.filter(item => !(item.id === itemId && item.type === type)));
    } else {
      // Update quantity
      setCartItems(cartItems.map(item =>
        (item.id === itemId && item.type === type)
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const handleRemoveFromCart = (itemId: string, type: 'grocery' | 'fuel') => {
    setCartItems(cartItems.filter(item => !(item.id === itemId && item.type === type)));
  };

  const handleCheckout = () => {
    if (!pickupDate) {
      toast({
        title: "Pickup date required",
        description: "Please select a pickup date to continue.",
        variant: "destructive"
      });
      return;
    }

    setIsCheckingOut(true);

    // Simulate processing
    setTimeout(() => {
      // Create order object
      const order = {
        id: `ORDER-${Date.now()}`,
        items: cartItems,
        totalPrice,
        currency: currencyInfo.code,
        currencySymbol: currencyInfo.symbol,
        paymentMethod,
        pickupDate: pickupDate.toISOString(),
        status: "confirmed",
        timestamp: new Date().toISOString(),
      };

      // Store order in localStorage for history
      const orders = JSON.parse(localStorage.getItem('grocery-orders') || '[]');
      orders.push(order);
      localStorage.setItem('grocery-orders', JSON.stringify(orders));

      // Show success message
      toast({
        title: "Order Placed Successfully",
        description: `Your order has been confirmed for pickup on ${format(pickupDate, "PP")}.`,
      });

      // Navigate to home screen
      navigate("/home");
      setIsCheckingOut(false);
    }, 2000);
  };

  const handleStripePayment = async () => {
    setStripeLoading(true);

    const lineItems = cartItems.map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      currency: currencyInfo.code
    }));

    const { data, error } = await supabase.functions.invoke('create-payment', {
      body: {
        line_items: lineItems,
        pickupDate: pickupDate,
        total: totalPrice,
        currency: currencyInfo.code
      }
    });

    if (error || !data?.url) {
      toast({
        title: "Payment Failed",
        description: "Could not start payment. Please try again.",
        variant: "destructive"
      });
      setStripeLoading(false);
      return;
    }
    // Open Stripe checkout in a new tab
    window.open(data.url, '_blank');
    setStripeLoading(false);
  };

  // Adjust prices based on currency
  const adjustPriceForCurrency = (price: number) => {
    if (currencyInfo.code === "IDR") return price;

    // Convert from IDR to the selected currency
    return price / currencyInfo.rate;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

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
            <h1 className="font-semibold text-lg">Grocery & Fuel</h1>
            <p className="text-sm text-muted-foreground">Order all your needs</p>
          </div>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="secondary"
              className="flex items-center gap-2"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItemsInCart > 0 && (
                <Badge className="ml-1">{totalItemsInCart}</Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent className="flex flex-col w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle>Shopping Cart</SheetTitle>
            </SheetHeader>

            <div className="flex flex-col flex-1">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10">
                  <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="font-medium text-lg">Your cart is empty</h3>
                  <p className="text-muted-foreground">Add items to your cart to continue</p>
                </div>
              ) : (
                <ScrollArea className="flex-1">
                  <div className="space-y-4 py-4">
                    {cartItems.map((item) => (
                      <CartItem
                        key={`${item.type}-${item.id}`}
                        item={item}
                        currencySymbol={currencyInfo.symbol}
                        onUpdateQuantity={(qty) => handleUpdateItemQuantity(item.id, item.type, qty)}
                        onRemove={() => handleRemoveFromCart(item.id, item.type)}
                      />
                    ))}
                  </div>
                </ScrollArea>
              )}

              {cartItems.length > 0 && (
                <div className="border-t pt-4 space-y-4 mt-auto">
                  <div className="space-y-4">
                    <div>
                      <Label>Pickup Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left mt-2 font-normal"
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {pickupDate ? format(pickupDate, "PPP") : <span>Select a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={pickupDate}
                            onSelect={setPickupDate}
                            disabled={(date) => {
                              // Disable dates in the past
                              return date < new Date();
                            }}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div>
                      <Label>Payment Method</Label>
                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                        className="grid grid-cols-2 gap-2 mt-2"
                      >
                        <div className="flex items-center space-x-2 border rounded-md p-3">
                          <RadioGroupItem value="qr" id="qr" />
                          <Label htmlFor="qr">QR Code</Label>
                        </div>
                        <div className="flex items-center space-x-2 border rounded-md p-3">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card">Credit/Debit</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{currencyInfo.symbol} {formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between font-medium text-lg">
                      <span>Total</span>
                      <span>{currencyInfo.symbol} {formatPrice(totalPrice)}</span>
                    </div>

                    {/* Stripe payment button */}
                    <Button
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                      onClick={handleStripePayment}
                      disabled={stripeLoading || cartItems.length === 0 || !pickupDate}
                    >
                      {stripeLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Redirecting to Stripe...
                        </>
                      ) : (
                        "Pay with Stripe"
                      )}
                    </Button>
                    {/* The native checkout button remains for fallback */}
                    <Button
                      className="w-full btn-gradient"
                      onClick={handleCheckout}
                      disabled={isCheckingOut || cartItems.length === 0 || !pickupDate}
                    >
                      {isCheckingOut ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Checkout"
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-10 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Add Fuel Section */}
      <div className="px-4 py-2 mb-2">
        <div className="rounded-xl bg-gradient-to-r from-blue-100/80 to-cyan-100/80 dark:from-blue-900/20 dark:to-cyan-900/20 p-4">
          <div className="flex items-center">
            <Fuel className="h-8 w-8 text-primary mr-3" />
            <div>
              <h3 className="font-medium">Add Fuel to Order</h3>
              <p className="text-sm text-muted-foreground">Combine with your grocery purchase</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs mb-1 block">Select Fuel Type</Label>
              <select
                className="w-full p-2 rounded-md text-sm bg-background border"
                value={selectedFuelType}
                onChange={(e) => setSelectedFuelType(e.target.value)}
                disabled={fuelLoading}
              >
                {fuelLoading ? (
                  <option>Loading...</option>
                ) : (
                  fuelTypes.map((fuel) => (
                    <option key={fuel.id} value={fuel.id} disabled={!fuel.available}>
                      {fuel.name} ({currencyInfo.symbol} {formatPrice(fuel.price)})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <Label className="text-xs mb-1 block">Quantity (L)</Label>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-2"
                  onClick={() => setFuelQuantity(Math.max(1, fuelQuantity - 1))}
                >
                  -
                </Button>
                <span className="px-4">{fuelQuantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-2"
                  onClick={() => setFuelQuantity(fuelQuantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          </div>

          <Button
            className="w-full mt-3"
            onClick={handleAddFuelToCart}
            disabled={fuelLoading}
          >
            {fuelLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Add Fuel to Cart"
            )}
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4">
        <GroceryCategories
          categories={EXTENDED_GROCERY_CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Products Grid */}
      <div className="p-4">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6].map((_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex justify-between pt-1">
                  <Skeleton className="h-6 w-14" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredItems.map((item) => (
                  <GroceryItem
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    description={item.description}
                    price={adjustPriceForCurrency(item.price)}
                    imageUrl={item.imageUrl}
                    category={item.category}
                    stockLevel={item.stockLevel}
                    currency={currencyInfo.code}
                    currencySymbol={currencyInfo.symbol}
                    onAddToCart={() => handleAddToCart(item.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found</p>
                <Button
                  variant="link"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
