
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { AuthLayout } from "./auth-layout";
import { Eye, EyeOff } from "lucide-react";

export function SignupScreen() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!name || !email || !phone || !password) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please fill in all fields",
      });
      setIsLoading(false);
      return;
    }

    // Save user email to localStorage
    localStorage.setItem("user-email", email);

    // Simulate account creation
    setTimeout(() => {
      toast({
        title: "Account created",
        description: "Let's verify your identity",
      });
      navigate("/face-verification");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Fill in your details to get started"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-white font-medium">Full Name</Label>
          <Input
            id="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-white font-medium">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-white font-medium">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-white font-medium">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl pr-10 bg-[#2A2A2A] border-gray-700 text-white placeholder:text-gray-400 focus:border-[#00C891]"
              required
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
          {isLoading ? "Creating account..." : "Create Account"}
        </Button>

        <div className="text-center">
          <p className="text-sm text-gray-400">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="underline font-medium text-[#00C891] hover:text-[#00FFC3] transition-colors"
            >
              Log in
            </button>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
