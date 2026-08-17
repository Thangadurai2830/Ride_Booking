// utils/map.js
// Map helper utilities for location, distance, and address handling.

// Example: Calculate distance between two lat/lng pairs using Haversine formula.
export function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => deg * (Math.PI / 180);
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return +(R * c).toFixed(2);
}

// Example: Dummy geocode function (replace with real API if needed)
// Converts address string to { lat, lng }
export async function geocodeAddress(address) {
  // Replace with actual geocoding API call
  // For demo, returns fixed location for known address
  if (address.toLowerCase().includes("mg road")) {
    return { lat: 12.9745, lng: 77.6051 };
  }
  if (address.toLowerCase().includes("electronic city")) {
    return { lat: 12.8497, lng: 77.6762 };
  }
  // Default: center of Bengaluru
  return { lat: 12.9716, lng: 77.5946 };
}

// Example: Dummy reverse geocode (lat/lng to address string)
export async function reverseGeocode(lat, lng) {
  // Replace with actual reverse geocoding API call
  // For demo, returns formatted string
  return `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
}

// Example: Calculate estimated fare based on distance and ride type
export function estimateFare(distanceKm, rideType = "standard") {
  let baseFare = 50;
  let perKmRate = 12;
  if (rideType === "premium") {
    baseFare = 100;
    perKmRate = 20;
  } else if (rideType === "pool") {
    baseFare = 30;
    perKmRate = 8;
  }
  return Math.round(baseFare + distanceKm * perKmRate);
}

// Add more map helpers as needed, e.g.:
// - getRoute(startLat, startLng, endLat, endLng)
// - checkIfWithinCityLimits(lat, lng)