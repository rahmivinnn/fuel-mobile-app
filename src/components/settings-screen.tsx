import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "@/contexts/profile-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TransactionHistory } from "@/components/transaction-history";
import { TopUpForm } from "@/components/top-up-form";
import { LogOut, Mail, Phone, RefreshCw, AlertCircle, Upload, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTheme } from "@/components/theme-provider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalization } from "@/contexts/localization-context";
import { useCountry } from "@/contexts/country-context";

export function SettingsScreen() {
  const navigate = useNavigate();
  const { profile, loading, error, refreshProfile } = useProfile();
  const { theme, setTheme } = useTheme();
  const { localization } = useLocalization();
  const { countries, selectedCountry, selectCountry } = useCountry();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Check if the user is authenticated with either token
    const token = localStorage.getItem('authToken') || localStorage.getItem('fuel-delivery-token');
    if (!token) {
      navigate('/login');
    }

    // Load profile image if available
    const storedProfileImage = localStorage.getItem('profile-image');
    if (storedProfileImage) {
      setProfileImage(storedProfileImage);
    }
  }, [navigate]);

  // Handle profile image upload
  const handleProfileImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast({
        variant: "destructive",
        title: "Invalid File Type",
        description: "Please select an image file.",
      });
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "File Too Large",
        description: "Please select an image smaller than 5MB.",
      });
      return;
    }

    // Read file as data URL
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageDataUrl = e.target?.result as string;
      setProfileImage(imageDataUrl);
      localStorage.setItem('profile-image', imageDataUrl);

      toast({
        title: "Profile Image Updated",
        description: "Your profile image has been updated successfully.",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);

    // Simulate logout process
    setTimeout(() => {
      // Remove both possible token keys
      localStorage.removeItem('authToken');
      localStorage.removeItem('fuel-delivery-token');
      localStorage.removeItem('user-profile'); // Also clear cached profile

      toast({
        title: "Success",
        description: "You have been logged out successfully",
      });

      navigate('/login');
    }, 800);
  };

  const handleRefreshProfile = async () => {
    setIsRefreshing(true);
    try {
      await refreshProfile();
      toast({
        title: "Success",
        description: "Profile data refreshed successfully",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to refresh profile data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div className="container max-w-lg mx-auto p-4 pb-20">
        <h1 className="text-2xl font-bold mb-6">Settings</h1>
        <div className="flex flex-col items-center justify-center py-10">
          <RefreshCw className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-center text-muted-foreground">Loading profile data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-lg mx-auto p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefreshProfile}
          disabled={isRefreshing}
          className="flex items-center gap-1"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      {error && !profile && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load profile data. Please try refreshing.
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefreshProfile}
              disabled={isRefreshing}
              className="mt-2 w-full"
            >
              {isRefreshing ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Refreshing...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Retry
                </>
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {profile && (
        <div className="space-y-6">
          {/* User Profile Card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Avatar className="h-16 w-16 flex-shrink-0">
                    <AvatarImage
                      src={profileImage || `https://i.pravatar.cc/150?u=${profile.id}`}
                      alt={profile.name}
                    />
                    <AvatarFallback>
                      {typeof profile.name === "string" && profile.name.trim()
                        ? profile.name.split(' ').map(n => n[0]).join('').toUpperCase()
                        : "??"}
                    </AvatarFallback>
                  </Avatar>

                  <label
                    htmlFor="profile-image-upload"
                    className="absolute -bottom-1 -right-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                  >
                    <Upload className="h-3 w-3" />
                    <span className="sr-only">Upload profile image</span>
                  </label>

                  <input
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageUpload}
                  />
                </div>

                <div className="space-y-1 overflow-hidden">
                  <h3 className="font-medium truncate">{profile.name}</h3>
                  <div className="flex items-center text-sm">
                    <Mail className="h-3.5 w-3.5 mr-1 text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground truncate">{profile.email}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="h-3.5 w-3.5 mr-1 text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground truncate">{profile.phone}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Balance and Top-Up */}
          <div className="space-y-4">
            <TopUpForm />
          </div>

          {/* App Settings */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>App Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="dark-mode">Dark Mode</Label>
                  <p className="text-xs text-muted-foreground">
                    Toggle between light and dark theme
                  </p>
                </div>
                <Switch
                  id="dark-mode"
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                />
              </div>

              {/* Language Settings */}
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select
                  defaultValue={localization.language}
                  onValueChange={(value) => {
                    toast({
                      title: "Language Updated",
                      description: `Language changed to ${value.toUpperCase()}`,
                    });
                  }}
                >
                  <SelectTrigger id="language" className="w-full">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="id">Bahasa Indonesia</SelectItem>
                    <SelectItem value="zh">中文</SelectItem>
                    <SelectItem value="ja">日本語</SelectItem>
                    <SelectItem value="ko">한국어</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Country Settings */}
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select
                  defaultValue={selectedCountry?.code || "US"}
                  onValueChange={(value) => {
                    selectCountry(value);
                  }}
                >
                  <SelectTrigger id="country" className="w-full">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.code}>
                        <div className="flex items-center">
                          <span className="mr-2">{country.flag}</span>
                          <span>{country.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Transaction History */}
          <TransactionHistory />

          {/* Logout Button */}
          <Button
            variant="destructive"
            className="w-full"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? 'Logging out...' : (
              <>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
