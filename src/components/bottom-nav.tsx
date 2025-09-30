
import { Link, useLocation } from "react-router-dom";
import { Home, ShoppingCart, Clock, Settings, History } from "lucide-react";

export function BottomNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    return currentPath === path;
  };

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/order", icon: ShoppingCart, label: "Order" },
    { path: "/track", icon: Clock, label: "Track" },
    { path: "/history", icon: History, label: "History" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-gray-800 py-1.5 px-2 flex items-center justify-around z-50 safe-area-bottom backdrop-blur-lg">
      {navItems.map(({ path, icon: Icon, label }) => (
        <Link
          key={path}
          to={path}
          className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-lg transition-all duration-200 ${
            isActive(path)
              ? "text-[#00C891] bg-[#00C891]/10"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          <Icon className={`h-4 w-4 ${isActive(path) ? "text-[#00C891]" : ""}`} />
          <span className={`text-[10px] mt-0.5 font-medium ${isActive(path) ? "text-[#00C891]" : "text-gray-400"}`}>
            {label}
          </span>
        </Link>
      ))}
    </div>
  );
}
