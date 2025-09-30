
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SplashScreen } from "@/components/splash-screen";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check for either token key that might be used
    const userToken = localStorage.getItem("fuel-delivery-token") || localStorage.getItem("authToken");
    
    const timeout = setTimeout(() => {
      if (userToken) {
        navigate("/home");
      }
      // If no token, let the SplashScreen component handle the redirection
    }, 1500);
    
    return () => clearTimeout(timeout);
  }, [navigate]);

  return <SplashScreen />;
};

export default Index;
