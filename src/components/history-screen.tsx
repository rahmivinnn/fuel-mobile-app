
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, Clock, ShoppingCart } from "lucide-react";

interface Order {
  id: string;
  station: string;
  fuelType: string;
  quantity: number;
  totalPrice: number;
  status: string;
  date?: string;
  agent?: {
    name: string;
    rating: number;
    image?: string;
  };
  items?: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    type: 'grocery' | 'fuel';
  }[];
  currencySymbol?: string;
}

export function HistoryScreen() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [activeTab, setActiveTab] = useState<"fuel" | "grocery">("fuel");

  useEffect(() => {
    // Load fuel orders from localStorage
    const fuelOrders = JSON.parse(localStorage.getItem('fuel-orders') || '[]');
    
    // Load grocery orders from localStorage
    const groceryOrders = JSON.parse(localStorage.getItem('grocery-orders') || '[]');
    
    // Add date if not present
    const allOrders = [...fuelOrders, ...groceryOrders].map((order: Order) => {
      if (!order.date) {
        return {
          ...order,
          date: new Date().toISOString().split('T')[0]
        };
      }
      return order;
    });
    
    setOrders(allOrders);
    setFilteredOrders(allOrders);
  }, []);

  useEffect(() => {
    // Apply filters
    let result = [...orders];
    
    // Filter by fuel/grocery type
    if (activeTab === "fuel") {
      result = result.filter(order => !order.items || order.items.some(item => item.type === 'fuel'));
    } else {
      result = result.filter(order => order.items && order.items.every(item => item.type === 'grocery'));
    }
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(order => 
        order.station?.toLowerCase().includes(query) || 
        order.id.toLowerCase().includes(query)
      );
    }
    
    // Apply status filter
    if (filterStatus !== "all") {
      result = result.filter(order => order.status === filterStatus);
    }
    
    setFilteredOrders(result);
  }, [searchQuery, filterStatus, orders, activeTab]);

  const handleOrderClick = (order: Order) => {
    navigate("/track", { state: { order } });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "preparing":
        return "bg-yellow-500/10 text-yellow-500";
      case "on-the-way":
        return "bg-blue-500/10 text-blue-500";
      case "arrived":
        return "bg-green-500/10 text-green-500";
      case "completed":
        return "bg-green-500/10 text-green-500";
      case "confirmed":
        return "bg-blue-500/10 text-blue-500";
      default:
        return "bg-gray-500/10 text-gray-500";
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const getFuelTypeName = (type: string) => {
    const fuelTypes: { [key: string]: string } = {
      "pertalite": "Pertalite",
      "pertamax": "Pertamax",
      "solar": "Solar",
      "regular": "Regular",
      "premium": "Premium",
      "diesel": "Diesel",
      "unleaded": "Unleaded",
      "sp95": "SP95"
    };
    return fuelTypes[type] || type;
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "preparing":
        return "Preparing";
      case "on-the-way":
        return "On the way";
      case "arrived":
        return "Arrived";
      case "completed":
        return "Completed";
      case "confirmed":
        return "Confirmed";
      default:
        return status;
    }
  };

  const getOrderTypeIcon = (order: Order) => {
    if (order.items && order.items.every(item => item.type === 'grocery')) {
      return <ShoppingCart className="h-4 w-4 mr-1" />;
    }
    return <Clock className="h-4 w-4 mr-1" />;
  };

  const getOrderTypeLabel = (order: Order) => {
    if (order.items) {
      const hasFuel = order.items.some(item => item.type === 'fuel');
      const hasGrocery = order.items.some(item => item.type === 'grocery');
      
      if (hasFuel && hasGrocery) {
        return "Fuel + Grocery";
      } else if (hasFuel) {
        return "Fuel Delivery";
      } else {
        return "Grocery Order";
      }
    }
    return "Fuel Delivery";
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="p-4 border-b sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <h1 className="font-semibold text-xl">Order History</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Order Type Tabs */}
        <Tabs defaultValue="fuel" onValueChange={(value) => setActiveTab(value as "fuel" | "grocery")}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="fuel">Fuel Orders</TabsTrigger>
            <TabsTrigger value="grocery">Grocery Orders</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>

        {/* Status Filters - scrollable on mobile */}
        <div className="overflow-x-auto pb-2 -mx-4 px-4">
          <Tabs defaultValue="all" onValueChange={setFilterStatus} className="min-w-max">
            <TabsList className="w-auto inline-flex">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="preparing">Preparing</TabsTrigger>
              <TabsTrigger value="on-the-way">On the way</TabsTrigger>
              <TabsTrigger value="arrived">Arrived</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0" />
            <TabsContent value="preparing" className="mt-0" />
            <TabsContent value="on-the-way" className="mt-0" />
            <TabsContent value="arrived" className="mt-0" />
            <TabsContent value="completed" className="mt-0" />
          </Tabs>
        </div>

        {/* Orders List */}
        <div className="space-y-3 mt-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="p-4 border rounded-xl bg-background card-hover"
                onClick={() => handleOrderClick(order)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0 mr-2">
                    <h3 className="font-medium truncate">{order.station}</h3>
                    <p className="text-sm text-muted-foreground flex items-center flex-wrap">
                      {getOrderTypeIcon(order)}
                      <span className="truncate">{order.date} • {getOrderTypeLabel(order)}</span>
                    </p>
                    {order.fuelType && !order.items && (
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {getFuelTypeName(order.fuelType)} • {order.quantity}L
                      </p>
                    )}
                    {order.items && (
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {order.items.length} items
                      </p>
                    )}
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="font-medium whitespace-nowrap">
                      {order.currencySymbol || "Rp"} {formatPrice(order.totalPrice || 0)}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>
                
                {/* Show agent if available and status is not preparing */}
                {order.agent && (order.status === "on-the-way" || order.status === "arrived" || order.status === "completed") && (
                  <div className="mt-3 flex items-center pt-3 border-t">
                    <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden flex-shrink-0">
                      <img 
                        src={order.agent.image || "https://i.pravatar.cc/150?u=agent"}
                        alt={order.agent.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://via.placeholder.com/150";
                        }}
                      />
                    </div>
                    <div className="ml-2 overflow-hidden">
                      <div className="text-sm truncate">{order.agent.name}</div>
                      <div className="flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="text-amber-500 mr-1"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        <span className="text-xs text-muted-foreground">{order.agent.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No orders found</p>
              <Button
                onClick={() => navigate("/home")}
                className="mt-4 rounded-xl"
              >
                Place an order
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
