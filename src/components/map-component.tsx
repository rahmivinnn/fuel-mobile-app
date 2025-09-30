
import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { MapPin, Satellite, Moon, Map } from "lucide-react";

// Mapbox token
const MAPBOX_TOKEN = "pk.eyJ1IjoiZnVlbGZyaWVuZGx5MjAyNSIsImEiOiJjbTlzZGZsOHowMW00Mm1xNGEzcHhzYnQ4In0.5K8rY561eFLN2hy0U7QPdw";

// Map style options
const MAP_STYLES = {
  standard: "mapbox://styles/mapbox/streets-v12",
  satellite: "mapbox://styles/mapbox/satellite-streets-v12",
  dark: "mapbox://styles/mapbox/dark-v11",
  '3d': "mapbox://styles/mapbox/light-v11" // Will add 3D buildings in useEffect
};

type MapStyle = "standard" | "satellite" | "dark" | "3d";

interface MapComponentProps {
  stations?: Array<{
    id: string;
    name: string;
    price?: number;
    currencySymbol?: string;
    location: { lat: number; lng: number };
    distance?: string;
    rating?: number;
  }>;
  onStationClick?: (stationId: string) => void;
  center?: [number, number];
}

export function MapComponent({
  stations = [],
  onStationClick,
  center = [106.827153, -6.175392] // Default to Jakarta
}: MapComponentProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [mapStyle, setMapStyle] = useState<MapStyle>("standard");

  // Initialize the map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: MAP_STYLES[mapStyle],
      center: center,
      zoom: 13,
      pitch: mapStyle === "3d" ? 45 : 0,
    });

    // Add navigation controls
    map.addControl(new mapboxgl.NavigationControl(), "bottom-right");

    mapRef.current = map;

    // Add 3D building layer if 3D style is selected
    if (mapStyle === "3d") {
      map.on('style.load', () => {
        // Add 3D buildings
        const layers = map.getStyle().layers;
        const labelLayerId = layers.find(
          (layer) => layer.type === 'symbol' && layer.layout && layer.layout['text-field']
        )?.id;

        map.addLayer(
          {
            'id': '3d-buildings',
            'source': 'composite',
            'source-layer': 'building',
            'filter': ['==', 'extrude', 'true'],
            'type': 'fill-extrusion',
            'minzoom': 15,
            'paint': {
              'fill-extrusion-color': '#aaa',
              'fill-extrusion-height': [
                'interpolate',
                ['linear'],
                ['zoom'],
                15,
                0,
                15.05,
                ['get', 'height']
              ],
              'fill-extrusion-base': [
                'interpolate',
                ['linear'],
                ['zoom'],
                15,
                0,
                15.05,
                ['get', 'min_height']
              ],
              'fill-extrusion-opacity': 0.6
            }
          },
          labelLayerId
        );
      });
    }

    // Cleanup
    return () => {
      map.remove();
    };
  }, [center, mapStyle]);

  // Add markers for stations when they change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    stations.forEach(station => {
      const markerElement = document.createElement("div");
      markerElement.className = "marker";

      // Create a custom marker with different colors based on station name
      let markerColor = 'bg-green-500';
      if (station.name === 'Shell Indonesia') {
        markerColor = 'bg-yellow-500';
      } else if (station.name === 'Mega Energy') {
        markerColor = 'bg-blue-500';
      }

      // Create a custom marker
      const customMarker = document.createElement("div");
      customMarker.className = `${markerColor} p-1 rounded-full shadow-lg`;

      // Add station icon
      customMarker.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 22h12"></path>
          <path d="M7 10a4 4 0 0 1 8 0v12H7V10z"></path>
          <path d="M15 10a4 4 0 0 0-8 0"></path>
          <path d="M11 6V2"></path>
          <path d="M7 6V2"></path>
        </svg>
      `;

      markerElement.appendChild(customMarker);

      // Create popup with station details if price is available
      if (station.price && station.currencySymbol) {
        const formattedPrice = new Intl.NumberFormat('id-ID').format(station.price);

        const popup = new mapboxgl.Popup({ offset: 25 })
          .setHTML(`
            <div class="p-3 min-w-[150px]">
              <h3 class="font-bold text-base">${station.name}</h3>
              <div class="flex justify-between items-center mt-1">
                <p class="text-primary font-semibold">${station.currencySymbol}${formattedPrice}</p>
                <button class="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">Select</button>
              </div>
            </div>
          `);

        const marker = new mapboxgl.Marker(markerElement)
          .setLngLat([station.location.lng, station.location.lat])
          .setPopup(popup)
          .addTo(mapRef.current);

        markersRef.current.push(marker);
      } else {
        const marker = new mapboxgl.Marker(markerElement)
          .setLngLat([station.location.lng, station.location.lat])
          .addTo(mapRef.current);

        markersRef.current.push(marker);
      }

      // Add click event to marker
      markerElement.addEventListener("click", () => {
        if (onStationClick) {
          onStationClick(station.id);
        }
      });
    });
  }, [stations, onStationClick]);

  const handleStyleChange = (value: string) => {
    setMapStyle(value as MapStyle);
  };

  return (
    <div className="relative w-full h-full">
      {/* Map Style Selector */}
      <div className="absolute bottom-4 right-4 z-10">
        <ToggleGroup type="single" value={mapStyle} onValueChange={handleStyleChange} className="bg-background/80 backdrop-blur-sm rounded-full border shadow-lg">
          <ToggleGroupItem value="standard" aria-label="Standard map" className="rounded-full">
            <Map className="h-5 w-5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="satellite" aria-label="Satellite map" className="rounded-full">
            <Satellite className="h-5 w-5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="dark" aria-label="Dark map" className="rounded-full">
            <Moon className="h-5 w-5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="3d" aria-label="3D map" className="rounded-full">
            <div className="relative">
              <Map className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 text-[10px] font-bold">3D</span>
            </div>
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div ref={mapContainerRef} className="w-full h-full" />

      {!mapRef.current && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary/30">
          <MapPin className="h-12 w-12 text-primary mb-4" />
          <p className="text-muted-foreground px-6 text-center">
            Loading map...
          </p>
        </div>
      )}
    </div>
  );
}
