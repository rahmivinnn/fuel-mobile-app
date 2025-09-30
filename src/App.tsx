import { ReactNode, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./components/theme-provider";
import { Toaster } from "./components/ui/toaster";
import { Toaster as SonnerToaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { SplashScreen } from "@/components/splash-screen";
import { LoginScreen } from "@/components/login-screen";
import { SignupScreen } from "@/components/signup-screen";
import { HomeScreen } from "@/components/home-screen";
import { OrderScreen } from "@/components/order-screen";
import { TrackOrderScreen } from "@/components/track-order-screen";
import { SettingsScreen } from "@/components/settings-screen";
import { HistoryScreen } from "@/components/history-screen";
import { GroceryScreen } from "@/components/grocery-screen";
import { BottomNav } from "@/components/bottom-nav";
import { PageLayout } from "@/components/page-layout";
import { CountryProvider } from "@/contexts/country-context";
import { LocalizationProvider } from "@/contexts/localization-context";
import { ProfileProvider } from "@/contexts/profile-context";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const location = useLocation();
  const path = location.pathname;
  const hideNav = ["/", "/login", "/signup"].includes(path);

  return (
    <PageLayout>
      <div className="min-h-screen flex flex-col pb-16 mobile-container ios-safe-padding">
        {children}
      </div>
      {!hideNav && <BottomNav />}
    </PageLayout>
  );
};

const RedirectInvalidRoute = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Detect invalid route, especially "/face-verification"
    const token = localStorage.getItem('authToken') || localStorage.getItem('fuel-delivery-token');
    // Check: wrong routes
    if (
      location.pathname === "/face-verification" ||
      ![
        "/", "/login", "/signup",
        "/home", "/order", "/track", "/history", "/settings", "/grocery"
      ].includes(location.pathname)
    ) {
      if (token) {
        navigate("/home", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }
  }, [location, navigate]);

  return null; // This component only does redirection
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <CountryProvider>
          <LocalizationProvider>
            <ProfileProvider>
                <Routes>
                  <Route path="/" element={
                    <PageLayout>
                      <SplashScreen />
                    </PageLayout>
                  } />
                  <Route path="/login" element={
                    <PageLayout>
                      <LoginScreen />
                    </PageLayout>
                  } />
                  <Route path="/signup" element={
                    <PageLayout>
                      <SignupScreen />
                    </PageLayout>
                  } />
                  <Route path="/*" element={
                    <>
                      <RedirectInvalidRoute />
                      <AppLayout>
                        <Routes>
                          <Route path="/home" element={<HomeScreen />} />
                          <Route path="/order" element={<OrderScreen />} />
                          <Route path="/track" element={<TrackOrderScreen />} />
                          <Route path="/history" element={<HistoryScreen />} />
                          <Route path="/settings" element={<SettingsScreen />} />
                          <Route path="/grocery" element={<GroceryScreen />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </AppLayout>
                    </>
                  }/>
                </Routes>
            </ProfileProvider>
          </LocalizationProvider>
        </CountryProvider>
        <SonnerToaster />
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
