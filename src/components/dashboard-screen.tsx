
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnalyticsDashboard } from "./dashboard/analytics-dashboard";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, PieChart, Pie, Cell } from "recharts";

export function DashboardScreen() {
  const navigate = useNavigate();

  // Mock data for fuel usage over time
  const fuelUsageData = [
    { name: "Jan", usage: 65 },
    { name: "Feb", usage: 59 },
    { name: "Mar", usage: 80 },
    { name: "Apr", usage: 81 },
    { name: "May", usage: 56 },
    { name: "Jun", usage: 55 },
    { name: "Jul", usage: 40 },
  ];

  // Mock vehicle performance metrics
  const vehiclePerformance = {
    mileage: "12.5 km/L",
    lastService: "2023-04-15",
    nextService: "2023-07-15",
    totalDistance: "24,568 km",
    fuelEfficiency: "Good"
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
            <h1 className="font-semibold text-lg">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Track your fuel and delivery metrics</p>
          </div>
        </div>
        
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-1" />
          Export
        </Button>
      </div>

      <div className="p-4">
        <Tabs defaultValue="overview">
          <div className="border-b mb-4">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
              <TabsTrigger value="performance" className="flex-1">Vehicle Performance</TabsTrigger>
              <TabsTrigger value="history" className="flex-1">History</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="overview" className="mt-0 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="text-2xl font-bold">12.5L</div>
                  <p className="text-xs text-muted-foreground mt-1">Avg Monthly Usage</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-2xl font-bold">23</div>
                  <p className="text-xs text-muted-foreground mt-1">Total Deliveries</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-2xl font-bold">$345</div>
                  <p className="text-xs text-muted-foreground mt-1">Total Spent</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-2xl font-bold">89%</div>
                  <p className="text-xs text-muted-foreground mt-1">On-time Delivery</p>
                </CardContent>
              </Card>
            </div>
            
            <AnalyticsDashboard />
          </TabsContent>
          
          <TabsContent value="performance" className="mt-0">
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>Vehicle Performance</CardTitle>
                <CardDescription>Performance metrics for your registered vehicle</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium">Mileage</div>
                      <div className="text-lg">{vehiclePerformance.mileage}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Total Distance</div>
                      <div className="text-lg">{vehiclePerformance.totalDistance}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Last Service</div>
                      <div className="text-lg">{vehiclePerformance.lastService}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Next Service Due</div>
                      <div className="text-lg">{vehiclePerformance.nextService}</div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium mb-1">Fuel Efficiency</div>
                    <div className="w-full bg-secondary h-3 rounded-full">
                      <div 
                        className="bg-primary h-3 rounded-full" 
                        style={{ width: '75%' }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Poor</span>
                      <span>Good</span>
                      <span>Excellent</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Schedule Maintenance</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Fuel Consumption History</CardTitle>
                <CardDescription>Track your vehicle's fuel efficiency over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={fuelUsageData}
                      margin={{
                        top: 5,
                        right: 10,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <RechartsTooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="usage"
                        stroke="hsl(var(--primary))"
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="history" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Delivery History</CardTitle>
                <CardDescription>View all your past fuel deliveries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...Array(5)].map((_, index) => (
                    <div key={index} className="flex items-center justify-between border-b pb-3">
                      <div>
                        <div className="font-medium">Order #{index + 1000}</div>
                        <div className="text-sm text-muted-foreground">Delivered on {new Date().toLocaleDateString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">12L Pertalite</div>
                        <div className="text-sm text-primary">Completed</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View All History</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

