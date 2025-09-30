
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function SplashScreen() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Clear any existing tokens to ensure proper login flow
    localStorage.removeItem("fuel-delivery-token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user-profile");

    const timeout = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        navigate("/login");
      }, 300);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [navigate]);

  if (!isVisible) return null;

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#0A0A0A] mobile-container ios-safe-padding">
      <div className="flex flex-col items-center">
        {/* Logo Icon - Centered and larger */}
        <div className="h-36 w-36 sm:h-48 sm:w-48 flex items-center justify-center animate-pulse">
          <img
            src="/lovable-uploads/fdb70e1b-798f-4788-b441-fa0cbd188ca5.png"
            alt="FuelFriendly Logo"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}
