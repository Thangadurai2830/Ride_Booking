import React, { useState, useRef } from "react";

// Use your own Google Maps API Key in .env file: REACT_APP_GOOGLE_MAPS_API_KEY
const GOOGLE_MAPS_API_KEY = "AIzaSyAZSD5JzC8TuzNQkclV0gMcOAKluSrxlOA";

// Helper for loading Google Maps JS API (once)
function loadGoogleMapsScript(apiKey, cb) {
  if (window.google && window.google.maps) {
    cb();
    return;
  }
  const scriptId = "google-maps-script";
  if (document.getElementById(scriptId)) {
    document.getElementById(scriptId).onload = cb;
    return;
  }
  const script = document.createElement("script");
  script.id = scriptId;
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
  script.async = true;
  script.onload = cb;
  document.body.appendChild(script);
}

const rideForOptions = [
  { value: "me", label: "For me" },
  { value: "others", label: "For others" },
];

export default function RideBooking() {
  const [pickup, setPickup] = useState("");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoff, setDropoff] = useState("");
  const [dropCoords, setDropCoords] = useState(null);
  const [rideFor, setRideFor] = useState("me");
  const [error, setError] = useState("");
  const [showDropSuggestions, setShowDropSuggestions] = useState(false);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const pickupMarker = useRef(null);
  const dropMarker = useRef(null);

  // Load Google Maps script on mount
  React.useEffect(() => {
    loadGoogleMapsScript(GOOGLE_MAPS_API_KEY, () => {
      // Default center: Madurai
      const madurai = { lat: 9.9306, lng: 78.1256 };
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: madurai,
        zoom: 13,
      });
    });
  }, []);

  // Update map markers on pickupCoords/dropCoords change
  React.useEffect(() => {
    if (!mapInstance.current) return;
    if (pickupCoords) {
      if (!pickupMarker.current) {
        pickupMarker.current = new window.google.maps.Marker({
          position: pickupCoords,
          map: mapInstance.current,
          icon: "http://maps.google.com/mapfiles/ms/icons/green-dot.png",
          label: "P",
        });
      } else {
        pickupMarker.current.setPosition(pickupCoords);
      }
      mapInstance.current.setCenter(pickupCoords);
    }
    if (dropCoords) {
      if (!dropMarker.current) {
        dropMarker.current = new window.google.maps.Marker({
          position: dropCoords,
          map: mapInstance.current,
          icon: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
          label: "D",
        });
      } else {
        dropMarker.current.setPosition(dropCoords);
      }
      if (pickupCoords) {
        // Fit bounds to both markers
        const bounds = new window.google.maps.LatLngBounds();
        bounds.extend(pickupCoords);
        bounds.extend(dropCoords);
        mapInstance.current.fitBounds(bounds);
      } else {
        mapInstance.current.setCenter(dropCoords);
      }
    }
  }, [pickupCoords, dropCoords]);

  // Geolocate for pickup
  const handleCurrentLocation = () => {
    setError("");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setPickupCoords({ lat, lng });
          // Reverse geocode to get address
          const address = await getAddressFromLatLng(lat, lng);
          setPickup(address || `Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
        },
        (err) => {
          setError("Unable to get current location.");
        }
      );
    } else {
      setError("Geolocation not supported.");
    }
  };

  // Reverse geocode lat/lng to address
  async function getAddressFromLatLng(lat, lng) {
    try {
      const resp = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
      );
      const data = await resp.json();
      if (data.results && data.results.length) {
        return data.results[0].formatted_address;
      }
    } catch {
      //
    }
    return null;
  }

  // Find dropoff suggestions using Places Autocomplete API
  const handleDropoffChange = async (e) => {
    const value = e.target.value;
    setDropoff(value);
    setError("");
    if (value.length > 0) {
      setShowDropSuggestions(true);
      // Use Google Places Autocomplete API
      try {
        const resp = await fetch(
          `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
            value
          )}&types=geocode&location=9.9306,78.1256&radius=20000&key=${GOOGLE_MAPS_API_KEY}`
        );
        const data = await resp.json();
        if (data.predictions) {
          setDropSuggestions(data.predictions.map((p) => p.description));
        } else {
          setDropSuggestions([]);
        }
      } catch {
        setDropSuggestions([]);
      }
    } else {
      setShowDropSuggestions(false);
      setDropSuggestions([]);
    }
  };

  // When user selects a dropoff suggestion, geocode and set marker
  const handleDropSuggestionClick = async (address) => {
    setDropoff(address);
    setShowDropSuggestions(false);
    // Geocode address to get lat/lng
    try {
      const resp = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address
        )}&key=${GOOGLE_MAPS_API_KEY}`
      );
      const data = await resp.json();
      if (data.results && data.results.length) {
        const { lat, lng } = data.results[0].geometry.location;
        setDropCoords({ lat, lng });
      }
    } catch {
      setError("Could not locate address.");
    }
  };

  // When pickup entered manually, geocode
  const handlePickupChange = async (e) => {
    const value = e.target.value;
    setPickup(value);
    setError("");
    setPickupCoords(null);
    // Geocode if address length > 4
    if (value.length > 4) {
      try {
        const resp = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
            value
          )}&key=${GOOGLE_MAPS_API_KEY}`
        );
        const data = await resp.json();
        if (data.results && data.results.length) {
          const { lat, lng } = data.results[0].geometry.location;
          setPickupCoords({ lat, lng });
        }
      } catch {
        // No-op
      }
    }
  };

  // BOOK button logic
  const handleBook = (e) => {
    e.preventDefault();
    setError("");
    if (!pickup || !dropoff) {
      setError("Please enter both pickup and dropoff locations.");
      return;
    }
    setBookingConfirmed(true);
  };

  const handleCancelBooking = () => {
    setBookingConfirmed(false);
    setPickup("");
    setDropoff("");
    setPickupCoords(null);
    setDropCoords(null);
    setRideFor("me");
    setError("");
  };

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "2rem",
      margin: "2rem auto",
      maxWidth: 1400,
      alignItems: "flex-start",
      justifyContent: "center",
    }}>
      {/* Left panel: Booking form */}
      <div style={{
        minWidth: 350,
        maxWidth: 420,
        padding: "2rem",
        background: "#fff",
        borderRadius: "20px",
        boxShadow: "0 2px 16px #ddd",
        marginBottom: "2rem",
      }}>
        <h2 style={{
          fontWeight: "bold",
          fontSize: "1.6rem",
          marginBottom: "2.2rem",
        }}>Get a ride</h2>
        <form onSubmit={handleBook} style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}>
          {/* Pickup location */}
          <div style={{
            background: "#f3f3f3",
            borderRadius: "12px",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            position: "relative",
          }}>
            <span style={{
              display: "inline-block",
              fontSize: "1.2rem",
              marginRight: ".4rem",
              color: "#333"
            }}>⬤</span>
            <input
              type="text"
              value={pickup}
              onChange={handlePickupChange}
              placeholder="Pickup location"
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: "1rem",
                flex: 1,
                color: "#222",
              }}
              autoComplete="off"
            />
            <button
              type="button"
              onClick={handleCurrentLocation}
              style={{
                background: "#1976d2",
                color: "#fff",
                borderRadius: "100px",
                border: "none",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                marginLeft: ".4rem",
                cursor: "pointer",
              }}
              title="Use current location"
            >📍</button>
          </div>
          {/* Dropoff location with suggestions */}
          <div style={{
            background: "#f3f3f3",
            borderRadius: "12px",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            position: "relative",
          }}>
            <span style={{
              display: "inline-block",
              fontSize: "1.2rem",
              marginRight: ".4rem",
              color: "#333"
            }}>▢</span>
            <input
              type="text"
              value={dropoff}
              onChange={handleDropoffChange}
              placeholder="Dropoff location"
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: "1rem",
                flex: 1,
                color: "#222",
              }}
              autoComplete="off"
              onFocus={() => {
                if (dropoff) setShowDropSuggestions(true);
              }}
              onBlur={() => {
                setTimeout(() => setShowDropSuggestions(false), 120);
              }}
            />
            <button
              type="button"
              style={{
                background: "#222",
                color: "#fff",
                borderRadius: "100px",
                border: "none",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.15rem",
                marginLeft: ".5rem",
                cursor: "pointer",
              }}
              tabIndex={-1}
              title="Add stop"
            >+</button>
            {/* Suggestions dropdown */}
            {showDropSuggestions && dropSuggestions.length > 0 && (
              <div style={{
                position: "absolute",
                left: "55px",
                top: "60px",
                background: "#fff",
                border: "1px solid #ddd",
                borderRadius: "11px",
                boxShadow: "0 2px 8px #eee",
                zIndex: 10,
                width: "80%",
                maxHeight: "180px",
                overflowY: "auto",
              }}>
                {dropSuggestions.map((loc) => (
                  <div
                    key={loc}
                    onMouseDown={() => handleDropSuggestionClick(loc)}
                    style={{
                      padding: "0.7rem 1rem",
                      cursor: "pointer",
                      borderBottom: "1px solid #f3f3f3",
                      fontSize: "1.07rem",
                      color: "#1976d2",
                    }}
                  >
                    {loc}
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* For me / For others */}
          <div style={{
            background: "#f3f3f3",
            borderRadius: "12px",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem"
          }}>
            <span style={{
              display: "inline-block",
              fontSize: "1.2rem",
              marginRight: ".4rem",
              color: "#333"
            }}>👤</span>
            <select
              value={rideFor}
              onChange={e => setRideFor(e.target.value)}
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: "1rem",
                flex: 1,
                color: "#222",
              }}
            >
              {rideForOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          {/* Book Button */}
          {!bookingConfirmed ? (
            <button
              type="submit"
              style={{
                background: "#182d66",
                color: "#fff",
                padding: "1rem 2.6rem",
                borderRadius: "15px",
                border: "none",
                fontWeight: "bold",
                fontSize: "1.09rem",
                cursor: "pointer",
                letterSpacing: "0.5px",
                boxShadow: "0 2px 8px #182d6633",
                marginTop: ".7rem"
              }}
              disabled={!pickup || !dropoff}
            >
              Book
            </button>
          ) : (
            <button
              type="button"
              style={{
                background: "#e53935",
                color: "#fff",
                padding: "1rem 2.6rem",
                borderRadius: "15px",
                border: "none",
                fontWeight: "bold",
                fontSize: "1.09rem",
                cursor: "pointer",
                letterSpacing: "0.5px",
                boxShadow: "0 2px 8px #e5393533",
                marginTop: ".7rem"
              }}
              onClick={handleCancelBooking}
            >
              Cancel Booking
            </button>
          )}
          {/* Booking confirmed message */}
          {bookingConfirmed && (
            <div style={{
              marginTop: "1.7rem",
              background: "#d0ffd8",
              borderRadius: "14px",
              padding: "1.2rem",
              color: "#2e7d32",
              fontWeight: "bold",
              fontSize: "1.14rem",
              textAlign: "center",
              boxShadow: "0 2px 8px #182d6677"
            }}>
              Your ride has been booked successfully!
            </div>
          )}
          {error && (
            <div style={{ color: "#e53935", fontWeight: "bold", textAlign: "center", marginTop: "1rem" }}>{error}</div>
          )}
        </form>
      </div>
      {/* Right panel: Map */}
      <div style={{
        flex: 1,
        minWidth: 400,
        maxWidth: 950,
        marginBottom: "2rem",
        height: "500px",
      }}>
        <div ref={mapRef} style={{
          width: "100%",
          height: "100%",
          borderRadius: "16px",
          boxShadow: "0 2px 8px #ddd",
          background: "#eee"
        }} />
      </div>
    </div>
  );
}