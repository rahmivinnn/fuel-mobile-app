import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { AuthLayout } from "./auth-layout";
import { Eye, EyeOff, Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function LoginScreen() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [isResetting, setIsResetting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter both email and password",
      });
      setIsLoading(false);
      return;
    }

    // Save user email to localStorage
    localStorage.setItem("user-email", email);

    // Simulate authentication process
    setTimeout(() => {
      // Store token in localStorage with the correct key that's checked elsewhere
      localStorage.setItem("fuel-delivery-token", "demo-token");
      // Also set authToken since some components check for this
      localStorage.setItem("authToken", "demo-token");

      // Create a default user profile
      const defaultProfile = {
        id: '123456',
        name: email.split('@')[0].split('.').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' '),
        email: email,
        phone: '+62123456789',
        balance: 500000,
        currency: 'IDR',
        transactions: [
          {
            id: 'tx1',
            type: 'topup',
            amount: 200000,
            date: new Date(Date.now() - 86400000 * 7).toISOString().split('T')[0],
            status: 'completed',
            description: 'Top up via Bank Transfer'
          }
        ]
      };

      // Save profile to localStorage
      localStorage.setItem('user-profile', JSON.stringify(defaultProfile));

      toast({
        title: "Success",
        description: "Please complete face verification to continue",
      });
      navigate("/face-verification");
      setIsLoading(false);
    }, 1000);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsResetting(true);

    if (!resetEmail) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter your email address",
      });
      setIsResetting(false);
      return;
    }

    // Simulate sending a password reset email
    setTimeout(() => {
      toast({
        title: "Reset Email Sent",
        description: "Check your inbox for password reset instructions",
      });
      setForgotPasswordOpen(false);
      setIsResetting(false);
      setResetEmail("");
    }, 1500);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your credentials to access your account"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-white font-medium">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-xl mobile-friendly-input bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="password" className="text-white font-medium">Password</Label>
            <button
              type="button"
              onClick={() => {
                setForgotPasswordOpen(true);
                setResetEmail(email);
              }}
              className="text-xs text-[#00C891] hover:text-[#00FFC3] transition-colors"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-xl pr-10 mobile-friendly-input bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full h-12 rounded-xl bg-gradient-to-r from-[#00C891] to-[#00FFC3] hover:opacity-90 text-black font-bold transition-opacity"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Log in"}
        </Button>

        <div className="text-center">
          <p className="text-sm text-gray-400">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="underline font-medium text-[#00C891] hover:text-[#00FFC3] transition-colors"
            >
              Sign up
            </button>
          </p>
        </div>
      </form>

      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-md bg-[#1A1A1A] border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Reset your password</DialogTitle>
            <DialogDescription className="text-gray-400">
              Enter your email address and we'll send you a link to reset your password.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgotPassword} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reset-email" className="text-white font-medium">Email address</Label>
              <div className="flex items-center space-x-2">
                <div className="grid flex-1 gap-2">
                  <Input
                    id="reset-email"
                    type="email"
                    placeholder="name@example.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="rounded-xl mobile-friendly-input bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
                    required
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="sm:justify-start">
              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#00C891] to-[#00FFC3] hover:opacity-90 text-black font-bold transition-opacity"
                disabled={isResetting}
              >
                {isResetting ? (
                  <>
                    <Mail className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send reset link"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AuthLayout>
  );
}
