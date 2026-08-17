import React, { useRef, useEffect } from "react";

/**
 * MapView component
 * Displays a Google Map centered on a location, with optional pickup/drop markers and route.
 * Props:
 *   apiKey: string (Google Maps JS API key)
 *   pickup: { lat: number, lng: number } (optional)
 *   drop: { lat: number, lng: number } (optional)
 *   height: string (e.g., "400px")
 *   width: string (e.g., "100%")
 */
export default function MapView({
  apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY, // Default: load from .env if not passed as prop
  pickup,
  drop,
  height = "400px",
  width = "100%",
}) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const directionsRendererRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    // Load Google Maps script if not already present
    function loadGoogleMapsScript(callback) {
      const existingScript = document.getElementById("googleMaps");
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
        script.id = "googleMaps";
        script.async = true;
        script.defer = true;
        script.onload = callback;
        document.body.appendChild(script);
      } else if (callback) {
        if (window.google && window.google.maps) {
          callback();
        } else {
          existingScript.onload = callback;
        }
      }
    }

    function initMap() {
      if (!isMounted || !window.google || !mapRef.current) return;
      const defaultCenter = { lat: 20.5937, lng: 78.9629 }; // India
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: pickup || defaultCenter,
        zoom: pickup ? 13 : 5,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      // Add pickup marker
      if (pickup) {
        new window.google.maps.Marker({
          position: pickup,
          map: mapInstance.current,
          label: "P",
          title: "Pickup Location",
          icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
          },
        });
      }

      // Add drop marker
      if (drop) {
        new window.google.maps.Marker({
          position: drop,
          map: mapInstance.current,
          label: "D",
          title: "Drop Location",
          icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
          },
        });
      }

      // Draw route if both pickup and drop
      if (pickup && drop) {
        const directionsService = new window.google.maps.DirectionsService();
        directionsRendererRef.current = new window.google.maps.DirectionsRenderer();
        directionsRendererRef.current.setMap(mapInstance.current);
        directionsService.route(
          {
            origin: pickup,
            destination: drop,
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === window.google.maps.DirectionsStatus.OK) {
              directionsRendererRef.current.setDirections(result);
            }
          }
        );
      }
    }

    loadGoogleMapsScript(initMap);

    // Cleanup directionsRenderer (prevent memory leaks)
    return () => {
      isMounted = false;
      if (
        directionsRendererRef.current &&
        directionsRendererRef.current.setMap
      ) {
        directionsRendererRef.current.setMap(null);
      }
    };
  }, [apiKey, pickup, drop]);

  return (
    <div
      ref={mapRef}
      style={{
        height,
        width,
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(30,41,59,0.13)",
        border: "1px solid rgba(255,255,255,0.2)",
        background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(225,245,255,0.4) 100%)",
      }}
      className="overflow-hidden"
    />
  );
}