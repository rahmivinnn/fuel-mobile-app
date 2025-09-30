
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, MapPin, Truck, Phone, ArrowLeft, User, ThumbsUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { MapComponent } from "@/components/map-component";

// Mock driver data with enhanced fields
const driverInfo = {
  id: "DRV-12345",
  name: "FuelFriendly Agent John",
  vehicle: "Honda PCX",
  plateNumber: "B 1234 XYZ",
  phone: "+62-812-3456-7890",
  image: "https://i.pravatar.cc/150?u=johndriver",
  rating: 4.8
};

export function TrackOrderScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Get order from navigation state or use a default
  const order = location.state?.order || {
    id: "ORDER-DEFAULT",
    station: "Default Station",
    fuelType: "pertamax",
    quantity: 5,
    status: "preparing",
    currencySymbol: "Rp"
  };

  const [orderStatus, setOrderStatus] = useState(order.status);
  const [eta, setEta] = useState(15);
  const [progress, setProgress] = useState(0);
  const [agentAccepted, setAgentAccepted] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [tipAmount, setTipAmount] = useState(0);
  const [tipOptions, setTipOptions] = useState<number[]>([5000, 10000, 15000]);
  const [orderWithAgent, setOrderWithAgent] = useState(order);

  // Initialize tip options based on currency
  useEffect(() => {
    if (order.currency === "USD") {
      setTipOptions([1, 2, 5]);
    } else if (order.currency === "GBP") {
      setTipOptions([1, 2, 5]);
    } else if (order.currency === "EUR") {
      setTipOptions([2, 5, 10]);
    } else if (order.currency === "JPY") {
      setTipOptions([500, 1000, 2000]);
    } else {
      // Default to IDR values
      setTipOptions([5000, 10000, 15000]);
    }
  }, [order.currency]);

  useEffect(() => {
    // Simulate order status changes
    const statusSequence = ["preparing", "accepted", "on-the-way", "arrived", "completed"];
    const currentIndex = statusSequence.indexOf(orderStatus);

    if (currentIndex < statusSequence.length - 1) {
      const timer = setTimeout(() => {
        const nextStatus = statusSequence[currentIndex + 1];
        setOrderStatus(nextStatus);

        if (nextStatus === "accepted" && !agentAccepted) {
          setAgentAccepted(true);

          // Add agent info to order
          const updatedOrder = {
            ...order,
            status: nextStatus,
            agent: {
              name: driverInfo.name,
              rating: driverInfo.rating,
              image: driverInfo.image
            }
          };
          setOrderWithAgent(updatedOrder);

          // Update in localStorage
          updateOrderInStorage(updatedOrder);
        } else {
          // Update status for other status changes
          const updatedOrder = {
            ...orderWithAgent,
            status: nextStatus
          };
          setOrderWithAgent(updatedOrder);
          updateOrderInStorage(updatedOrder);
        }

        if (nextStatus === "completed") {
          setShowRating(true);
        }

        // Show toast notification
        const messages: {[key: string]: string} = {
          "accepted": "A FuelFriendly Agent has accepted your order!",
          "on-the-way": "FuelFriendly Agent is on the way to your location!",
          "arrived": "FuelFriendly Agent has arrived at your location!",
          "completed": "Order completed! Please rate your experience with our FuelFriendly Agent."
        };

        if (messages[nextStatus]) {
          toast({
            title: "Order Update",
            description: messages[nextStatus]
          });
        }
      }, currentIndex === 0 ? 5000 : 10000);

      return () => clearTimeout(timer);
    }
  }, [orderStatus, order.id, agentAccepted, toast]);

  const updateOrderInStorage = (updatedOrder: any) => {
    // Check if it's a fuel order
    const fuelOrders = JSON.parse(localStorage.getItem('fuel-orders') || '[]');
    const fuelOrderIndex = fuelOrders.findIndex((o: any) => o.id === updatedOrder.id);

    if (fuelOrderIndex !== -1) {
      fuelOrders[fuelOrderIndex] = updatedOrder;
      localStorage.setItem('fuel-orders', JSON.stringify(fuelOrders));
      return;
    }

    // If not found in fuel orders, check grocery orders
    const groceryOrders = JSON.parse(localStorage.getItem('grocery-orders') || '[]');
    const groceryOrderIndex = groceryOrders.findIndex((o: any) => o.id === updatedOrder.id);

    if (groceryOrderIndex !== -1) {
      groceryOrders[groceryOrderIndex] = updatedOrder;
      localStorage.setItem('grocery-orders', JSON.stringify(groceryOrders));
    }
  };

  useEffect(() => {
    // Update ETA and progress
    if (orderStatus === "preparing") {
      setProgress(10);
    } else if (orderStatus === "accepted") {
      setProgress(30);
      setEta(12);
    } else if (orderStatus === "on-the-way") {
      setProgress(60);

      // Countdown ETA
      const interval = setInterval(() => {
        setEta(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    } else if (orderStatus === "arrived") {
      setProgress(90);
      setEta(0);
    } else if (orderStatus === "completed") {
      setProgress(100);
    }
  }, [orderStatus]);

  const handleRatingSubmit = () => {
    // In a real app, this would send the rating and tip to the backend
    toast({
      title: "Thank You for Your Feedback!",
      description: `Your ${rating}-star rating for our FuelFriendly Agent has been submitted${tipAmount > 0 ? ` with a ${order.currencySymbol}${formatPrice(tipAmount)} tip` : ''}.`,
    });

    // Update order with rating in localStorage
    const finalOrder = {
      ...orderWithAgent,
      agentRating: rating,
      tipAmount: tipAmount
    };

    updateOrderInStorage(finalOrder);

    setShowRating(false);
    navigate("/history");
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const renderStatusContent = () => {
    switch (orderStatus) {
      case "preparing":
        return (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Clock className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <h3 className="font-semibold">Preparing your order</h3>
            <p className="text-sm text-muted-foreground mt-1">
              We're looking for a FuelFriendly Agent to deliver your order
            </p>
          </div>
        );
      case "accepted":
        return (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold">FuelFriendly Agent accepted your order</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your agent is preparing your order
            </p>
          </div>
        );
      case "on-the-way":
        return (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Truck className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold">FuelFriendly Agent on the way</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your order will arrive in approximately {eta} minutes
            </p>
          </div>
        );
      case "arrived":
        return (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold">FuelFriendly Agent has arrived</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Please meet the agent to receive your order
            </p>
          </div>
        );
      case "completed":
        if (!showRating) {
          return (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <ThumbsUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Order Completed</h3>
              <Button
                className="mt-4"
                onClick={() => setShowRating(true)}
              >
                Rate Your FuelFriendly Agent
              </Button>
            </div>
          );
        }
        return null;
      default:
        return null;
    }
  };

  // Check if this is a grocery-only order
  const isGroceryOrder = order.items && order.items.every(item => item.type === 'grocery');

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="p-4 flex items-center border-b sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="font-semibold text-lg">Track Order</h1>
          <div className="text-sm text-muted-foreground">
            Order #{order.id.split("-")[1]}
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {showRating ? (
          <div className="bg-background rounded-xl p-4 space-y-6 animate-fade-in">
            <div className="text-center">
              <h3 className="font-semibold text-lg">Rate Your Experience</h3>
              <p className="text-sm text-muted-foreground mt-1">
                How was your experience with our FuelFriendly Agent?
              </p>
            </div>

            {/* Agent info */}
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden mr-3">
                <img
                  src={driverInfo.image}
                  alt={driverInfo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/150";
                  }}
                />
              </div>
              <div>
                <div className="font-medium">{driverInfo.name}</div>
              </div>
            </div>

            <div className="flex justify-center space-x-2 py-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                    rating >= star ? "bg-amber-100 text-amber-500" : "bg-secondary"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill={rating >= star ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Add a tip for your FuelFriendly Agent? (Optional)</h4>
              <div className="flex space-x-2">
                {tipOptions.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setTipAmount(amount)}
                    className={`flex-1 py-2 border rounded-xl transition-all ${
                      tipAmount === amount
                        ? "bg-primary/10 border-primary"
                        : "bg-background hover:bg-secondary/50"
                    }`}
                  >
                    {order.currencySymbol} {formatPrice(amount)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTipAmount(0)}
                  className={`flex-1 py-2 border rounded-xl transition-all ${
                    tipAmount === 0
                      ? "bg-primary/10 border-primary"
                      : "bg-background hover:bg-secondary/50"
                  }`}
                >
                  No Tip
                </button>
              </div>
            </div>

            <Button
              className="w-full h-12 rounded-xl btn-gradient mt-4"
              disabled={rating === 0}
              onClick={handleRatingSubmit}
            >
              Submit Rating
            </Button>
          </div>
        ) : (
          <>
            {/* Map with real-time tracking */}
            <div className="h-60 rounded-xl overflow-hidden border">
              <MapComponent
                stations={[
                  {
                    id: "agent",
                    name: agentAccepted ? driverInfo.name : "Your Agent",
                    location: {
                      lat: -6.175392 + (Math.random() * 0.01 - 0.005),
                      lng: 106.827153 + (Math.random() * 0.01 - 0.005)
                    }
                  },
                  {
                    id: "destination",
                    name: "Your Location",
                    location: { lat: -6.175392, lng: 106.827153 }
                  }
                ]}
                center={[106.827153, -6.175392]}
              />
            </div>

            {/* Order Status */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">Order Progress</h3>
                <span className="text-sm text-muted-foreground">
                  {Math.round(progress)}%
                </span>
              </div>
              <Progress value={progress} className="h-2" />

              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Preparing</span>
                <span>Accepted</span>
                <span>{isGroceryOrder ? "Processing" : "On the way"}</span>
                <span>{isGroceryOrder ? "Ready" : "Arrived"}</span>
              </div>
            </div>

            {/* Status Content */}
            <div className="py-4">
              {renderStatusContent()}
            </div>

            {/* Order details */}
            {order.items && (
              <div className="bg-secondary/20 rounded-xl p-4">
                <h3 className="font-medium mb-3">Order Details</h3>
                <div className="space-y-2 mb-4">
                  {order.items.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{item.quantity} x {item.name}</span>
                      <span>{order.currencySymbol} {formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2 font-medium">
                    <div className="flex justify-between">
                      <span>Total</span>
                      <span>{order.currencySymbol} {formatPrice(order.totalPrice)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Driver Information */}
            {agentAccepted && (
              <div className="bg-secondary/20 rounded-xl p-4">
                <h3 className="font-medium mb-3">FuelFriendly Agent</h3>
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-secondary overflow-hidden">
                    <img
                      src={driverInfo.image}
                      alt={driverInfo.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/150";
                      }}
                    />
                  </div>
                  <div className="ml-3">
                    <div className="font-medium">{driverInfo.name}</div>
                    <div className="text-xs flex items-center text-amber-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="mr-1"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {driverInfo.rating}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span>{driverInfo.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Plate Number</span>
                    <span>{driverInfo.plateNumber}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Button */}
            {agentAccepted && (
              <Button
                className="w-full flex items-center justify-center h-12 rounded-xl"
                variant="outline"
              >
                <Phone className="mr-2 h-4 w-4" />
                Contact FuelFriendly Agent
              </Button>
            )}

            {/* Support Button */}
            <Button
              className="w-full h-12 rounded-xl btn-gradient"
              onClick={() => navigate("/history")}
            >
              View Order History
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
