
import React from "react";
import { MapPin, Route } from "lucide-react";
import { MapComponent } from "@/components/map-component";

interface RouteMapToStationProps {
  userLocation: { lat: number; lng: number };
  stationLocation: { lat: number; lng: number };
  stationName: string;
}

// Sederhana: render kedua posisi di MapComponent (marker user & stasiun)
// Route polyline dapat ditambahkan jika MapComponent support, 
// atau bisa diimprove nanti sesuai kebutuhan
export function RouteMapToStation({
  userLocation,
  stationLocation,
  stationName
}: RouteMapToStationProps) {
  return (
    <div className="rounded-xl overflow-hidden border mb-4 h-64">
      <MapComponent
        stations={[
          {
            id: "user",
            name: "You",
            location: { lat: userLocation.lat, lng: userLocation.lng }
          },
          {
            id: "station",
            name: stationName,
            location: { lat: stationLocation.lat, lng: stationLocation.lng }
          }
        ]}
        center={[stationLocation.lng, stationLocation.lat]}
      />
      <div className="flex items-center p-2 bg-background/80 absolute bottom-3 left-3 rounded-lg shadow-lg text-primary">
        <Route className="h-5 w-5 mr-2" />
        <span>Route to {stationName}</span>
      </div>
    </div>
  );
}
