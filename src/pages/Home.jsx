import React, { useState } from "react";

// Import images from src/assets
import bikeRideImg from "../assets/bike-ride.jpg";
import carRideImg from "../assets/car-ride.jpg";
import autoRideImg from "../assets/auto-ride.jpg";
import cabRideImg from "../assets/cab-ride.jpg";
import attraction1Img from "../assets/attraction1.jpg";
import attraction2Img from "../assets/attraction2.jpg";
import attraction3Img from "../assets/attraction3.jpg";
import user1Img from "../assets/user1.jpg";
import user2Img from "../assets/user2.jpg";
import user3Img from "../assets/user3.jpg";
import user4Img from "../assets/user4.jpg";
import logoImg from "../assets/logo.jpg";

// Vehicle types
const VEHICLE_TYPES = [
  { value: "bike", label: "Bike", icon: "🚴‍♂️" },
  { value: "car", label: "Car", icon: "🚗" },
  { value: "auto", label: "Auto", icon: "🛺" },
  { value: "cab", label: "Cab", icon: "🚐" },
];

const rideForOptions = [
  { value: "me", label: "For me", icon: "👤" },
  { value: "others", label: "For others", icon: "👥" },
];

const BENEFITS = [
  {
    icon: "⚡",
    title: "Instant Booking",
    description: "Book rides in seconds with just a few taps. No waiting in long queues, no hassle."
  },
  {
    icon: "🛡️",
    title: "Safety First",
    description: "Verified drivers, real-time GPS tracking, and emergency features keep you secure."
  },
  {
    icon: "💸",
    title: "Affordable Pricing",
    description: "Competitive rates for every kilometer. Transparent fares, no hidden charges."
  },
  {
    icon: "🚦",
    title: "Multiple Vehicle Options",
    description: "Choose Bike, Car, Auto or Cab as per your need, group size, and preference."
  },
  {
    icon: "🕒",
    title: "24/7 Availability",
    description: "We operate round the clock. Book a ride anytime, anywhere in the city."
  },
  {
    icon: "🤝",
    title: "Easy Payment",
    description: "Pay by cash, card, wallet, UPI. Flexible modes for your convenience."
  },
  {
    icon: "🌱",
    title: "Eco Friendly",
    description: "Bike rides and shared autos help reduce your carbon footprint."
  }
];

// Attraction images (including logo as first image)
const EXPLAIN_IMAGES = [
  { src: logoImg, alt: "Company Logo" },
  { src: bikeRideImg, alt: "Bike Ride" },
  { src: carRideImg, alt: "Car Ride" },
  { src: autoRideImg, alt: "Auto Ride" },
  { src: cabRideImg, alt: "Cab Ride" },
  { src: attraction1Img, alt: "App User" },
  { src: attraction2Img, alt: "Safety Feature" },
  { src: attraction3Img, alt: "Payment" },
];

const FACILITIES = [
  {
    type: "Bike Ride",
    icon: "🚴‍♂️",
    details: [
      "Quick solo commutes",
      "Low cost, high speed",
      "Doorstep pickup/drop",
      "Safety helmet for all rides"
    ],
    description: "Perfect for solo travelers who want eco-friendly, fast city rides. All bike partners are trained and equipped with safety gear."
  },
  {
    type: "Car Ride",
    icon: "🚗",
    details: [
      "Comfortable seating",
      "AC available",
      "Verified drivers",
      "Ideal for family or business trips"
    ],
    description: "Enjoy privacy and comfort in our cars. Choose your preferred car type and enjoy air conditioning and music on the go."
  },
  {
    type: "Auto Ride",
    icon: "🛺",
    details: [
      "Best for short city commutes",
      "Affordable fares",
      "No haggling, fixed prices",
      "Easy payment options"
    ],
    description: "Auto rides are great for quick and economical city travel. Fixed fares and local expertise ensure a smooth experience."
  },
  {
    type: "Cab Ride",
    icon: "🚐",
    details: [
      "Ideal for groups",
      "Employee/shift pickup",
      "Book in advance",
      "Professional cab service"
    ],
    description: "Our cabs are perfect for group travel, events, or employee transport. Book in advance for guaranteed availability."
  },
];

const TESTIMONIALS = [
  {
    name: "Priya S.",
    photo: user1Img,
    feedback: "BikeRide is my daily choice for college. Safe, fast, and cheap. Drivers are always polite!"
  },
  {
    name: "Ramesh K.",
    photo: user2Img,
    feedback: "Booked a cab for my team, and the experience was seamless. Route optimization saved us time!"
  },
  {
    name: "Anjali P.",
    photo: user3Img,
    feedback: "Auto rides are a blessing for last-mile travel. No haggling, fixed price, easy payment!"
  },
  {
    name: "Vikram T.",
    photo: user4Img,
    feedback: "Car rides are very comfortable, and the app lets me book instantly. Highly recommended!"
  },
];

export default function Home() {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [rideFor, setRideFor] = useState("me");
  const [vehicleType, setVehicleType] = useState("bike");
  const [error, setError] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!pickup || !dropoff) {
      setError("Please enter pickup and destination.");
      return;
    }
    setError("");
    setBookingConfirmed(true);
  };

  const handleCancelBooking = () => {
    setBookingConfirmed(false);
    setPickup("");
    setDropoff("");
    setVehicleType("bike");
    setRideFor("me");
  };

  function imgStyle() {
    return {
      width: "100%",
      maxWidth: "180px",
      height: "120px",
      borderRadius: "16px",
      objectFit: "cover",
      boxShadow: "0 2px 12px #182d6677",
      border: "2px solid #ffd600",
      background: "#fff",
    };
  }

  return (
    <div
      style={{
        minHeight: "calc(100vh - 120px)",
        width: "100%",
        background: "linear-gradient(120deg, #182d66 0%, #312d46 62%, #1565c0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 0 4rem 0",
      }}
    >
      {/* Logo */}
      <div style={{
        width: "100%",
        maxWidth: "180px",
        margin: "2rem auto 0 auto",
        textAlign: "center"
      }}>
        <img
          src={logoImg}
          alt="BikeRide Logo"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "20px",
            objectFit: "cover",
            boxShadow: "0 2px 18px #182d6677",
            border: "2px solid #ffd600",
            background: "#fff",
            margin: "0 auto"
          }}
        />
      </div>
      {/* Heading & Offer */}
      <div style={{
        width: "100%",
        maxWidth: "650px",
        margin: "1rem auto 0 auto",
        textAlign: "center",
      }}>
        <h1 style={{
          fontSize: "2.3rem",
          fontWeight: "bold",
          marginBottom: "1.2rem",
          color: "#ffd600",
          letterSpacing: "1px",
          lineHeight: "1.18",
        }}>
          Bike, Car, Auto & Cab Rides
        </h1>
        <div style={{ marginBottom: "1.1rem", fontSize: "1.09rem" }}>
          <span style={{ color: "#43a047", fontWeight: "bold", marginRight: "0.8rem" }}>
            <span role="img" aria-label="offer" style={{ fontSize: "1.1rem" }}>🏷️</span>
            Up to 50% off your first 5 rides.
          </span>
          <span style={{ color: "#ffd600" }}>
            T&Cs apply. <span style={{ fontSize: "0.96rem", color: "#fff" }}>*Valid within 15 days of signup.</span>
          </span>
        </div>
      </div>

      {/* Booking Form */}
      <form onSubmit={handleBook} style={{
        width: "100%",
        maxWidth: "480px",
        margin: "2rem auto 0 auto",
        background: "#fff",
        borderRadius: "30px",
        boxShadow: "0 4px 32px #182d6633",
        padding: "2.8rem 2.4rem 2.6rem 2.4rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
      }}>
        {/* Vehicle type select */}
        <div style={{
          display: "flex",
          gap: "0.95rem",
          marginBottom: "0.7rem",
          justifyContent: "center"
        }}>
          {VEHICLE_TYPES.map((v) => (
            <button
              key={v.value}
              type="button"
              onClick={() => setVehicleType(v.value)}
              style={{
                background: vehicleType === v.value ? "#182d66" : "#f4f6fa",
                color: vehicleType === v.value ? "#ffd600" : "#182d66",
                border: "none",
                borderRadius: "15px",
                padding: "0.65rem 1.3rem",
                fontWeight: "bold",
                fontSize: "1.07rem",
                cursor: "pointer",
                boxShadow: vehicleType === v.value ? "0 2px 10px #182d6677" : "none",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "background .13s"
              }}
            >
              <span style={{ fontSize: "1.3rem" }}>{v.icon}</span>
              {v.label}
            </button>
          ))}
        </div>

        {/* Form fields */}
        <div style={{
          background: "#f6f8fc",
          borderRadius: "14px",
          padding: "1rem 1.2rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "0.7rem",
        }}>
          <span style={{
            fontSize: "1.25rem",
            color: "#1976d2",
            marginRight: ".7rem"
          }}>⬤</span>
          <input
            type="text"
            value={pickup}
            onChange={e => setPickup(e.target.value)}
            placeholder="Enter pickup location"
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: "1.1rem",
              flex: 1,
              color: "#182d66",
            }}
            autoComplete="off"
          />
          <button
            type="button"
            style={{
              background: "#1976d2",
              color: "#fff",
              borderRadius: "100px",
              border: "none",
              width: "37px",
              height: "37px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.3rem",
              marginLeft: ".7rem",
              cursor: "pointer",
              boxShadow: "0 2px 8px #1565c044"
            }}
            title="Use current location"
          >📍</button>
        </div>
        <div style={{
          background: "#f6f8fc",
          borderRadius: "14px",
          padding: "1rem 1.2rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "0.7rem",
        }}>
          <span style={{
            fontSize: "1.25rem",
            color: "#1976d2",
            marginRight: ".7rem"
          }}>▢</span>
          <input
            type="text"
            value={dropoff}
            onChange={e => setDropoff(e.target.value)}
            placeholder="Enter destination"
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: "1.1rem",
              flex: 1,
              color: "#182d66",
            }}
            autoComplete="off"
          />
        </div>
        <div style={{
          background: "#f6f8fc",
          borderRadius: "14px",
          padding: "1rem 1.2rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "0.7rem",
        }}>
          <span style={{
            fontSize: "1.25rem",
            color: "#1976d2",
            marginRight: ".7rem"
          }}>👤</span>
          <select
            value={rideFor}
            onChange={e => setRideFor(e.target.value)}
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: "1.09rem",
              flex: 1,
              color: "#182d66",
            }}
          >
            {rideForOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Book/cancel buttons */}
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

      {/* Images section for explanation and attraction */}
      <section style={{
        width: "100%",
        maxWidth: "900px",
        margin: "3rem auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "1.5rem",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 1rem",
      }}>
        {EXPLAIN_IMAGES.map(img => (
          <img key={img.src} src={img.src} alt={img.alt} style={imgStyle()} />
        ))}
      </section>

      {/* Facilities Section */}
      <section style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "3rem auto 0 auto",
        padding: "0 1rem",
      }}>
        <h2 style={{
          textAlign: "center",
          marginBottom: "2.2rem",
          fontWeight: "bold",
          fontSize: "1.6rem",
          color: "#ffd600",
          letterSpacing: "0.5px",
        }}>
          Our Ride Facilities
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.2rem",
        }}>
          {FACILITIES.map(f => (
            <div
              key={f.type}
              style={{
                background: "linear-gradient(132deg, #182d66 0%, #212121 86%, #1565c0 100%)",
                color: "#ffd600",
                borderRadius: "16px",
                boxShadow: "0 2px 18px #182d6677",
                padding: "1.5rem 1.2rem 1.2rem 1.2rem",
                minHeight: "270px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative",
                transition: "transform .18s",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "1.3rem", marginBottom: ".6rem", color: "#ffd600" }}>
                {f.icon} {f.type}
              </div>
              <ul style={{
                paddingLeft: "1.2rem",
                marginBottom: "0",
                fontSize: "1.08rem",
                color: "#fff",
                textAlign: "left",
                width: "100%",
              }}>
                {f.details.map(p => (
                  <li key={p} style={{ marginBottom: ".4rem" }}>
                    {p}
                  </li>
                ))}
              </ul>
              <div style={{
                marginTop: "1rem",
                background: "#fff",
                color: "#182d66",
                borderRadius: "9px",
                padding: "0.7rem 1rem",
                fontSize: "0.98rem",
                boxShadow: "0 1px 8px #182d6630"
              }}>
                {f.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "3rem auto 0 auto",
        padding: "0 1rem",
      }}>
        <h2 style={{
          textAlign: "center",
          marginBottom: "2.2rem",
          fontWeight: "bold",
          fontSize: "1.6rem",
          color: "#ffd600",
          letterSpacing: "0.5px",
        }}>
          Benefits of Using BikeRide
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2.1rem",
        }}>
          {BENEFITS.map(benefit => (
            <div key={benefit.title} style={{
              background: "#fff",
              color: "#182d66",
              borderRadius: "12px",
              boxShadow: "0 2px 12px #182d6633",
              padding: "1.1rem 1rem 1rem 1rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              minHeight: "120px",
            }}>
              <div style={{ fontSize: "1.4rem", marginBottom: ".5rem" }}>{benefit.icon}</div>
              <div style={{ fontWeight: "bold", fontSize: "1.12rem", marginBottom: ".4rem" }}>{benefit.title}</div>
              <div style={{ fontSize: "1.01rem", color: "#312d46" }}>{benefit.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "3rem auto 0 auto",
        padding: "0 1rem",
      }}>
        <h2 style={{
          textAlign: "center",
          marginBottom: "2.2rem",
          fontWeight: "bold",
          fontSize: "1.6rem",
          color: "#ffd600",
          letterSpacing: "0.5px",
        }}>
          What Our Riders Say
        </h2>
        <div style={{
          display: "flex",
          gap: "1.2rem",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "2rem",
        }}>
          {TESTIMONIALS.map(t => (
            <div
              key={t.name}
              style={{
                background: "#fff",
                color: "#182d66",
                borderRadius: "13px",
                boxShadow: "0 2px 12px #182d6633",
                padding: "1.1rem 1rem 1rem 1rem",
                minWidth: "190px",
                maxWidth: "230px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              }}
            >
              <img
                src={t.photo}
                alt={t.name}
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "100%",
                  objectFit: "cover",
                  marginBottom: ".6rem",
                  border: "2px solid #1565c0"
                }}
              />
              <div style={{ fontWeight: "bold", fontSize: "1.09rem", marginBottom: ".5rem" }}>
                {t.name}
              </div>
              <div style={{ fontSize: "0.97rem", color: "#212121", textAlign: "center" }}>
                "{t.feedback}"
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Explanation Section */}
      <section style={{
        width: "100%",
        maxWidth: "950px",
        margin: "3rem auto 0 auto",
        padding: "0 1rem",
      }}>
        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            boxShadow: "0 2px 16px #1565c044",
            padding: "2.1rem 1.7rem",
            fontSize: "1.09rem",
            color: "#182d66",
            maxWidth: "95%",
          }}
        >
          <h3 style={{
            fontWeight: "bold",
            fontSize: "1.28rem",
            color: "#1565c0",
            marginBottom: ".7rem"
          }}>
            Why Choose BikeRide?
          </h3>
          <p style={{ marginBottom: "1.2rem", color: "#212121", fontSize: "1.03rem" }}>
            BikeRide is your one-stop solution for all urban travel needs. Whether you want a quick bike ride for a solo trip, a comfortable car for a family outing, an auto for last-mile connectivity, or a cab for group travel, BikeRide has got you covered. Our transparent pricing, verified drivers, and dedicated support ensure a stress-free ride every time. Book instantly, pay easily, and travel safely across the city. 
          </p>
          <ul style={{ paddingLeft: "1.3rem", marginBottom: "1rem" }}>
            <li>Instant booking for bike, car, auto, and cab</li>
            <li>Advanced safety features: driver verification, live GPS tracking, SOS button</li>
            <li>Multiple payment methods: cash, wallet, UPI, credit/debit cards</li>
            <li>Transparent pricing, no hidden charges</li>
            <li>Business solutions: employee transport, event shuttles</li>
            <li>Schedule rides for later, or book on demand</li>
            <li>Eco-friendly options available</li>
            <li>Attractive offers for new and regular users</li>
            <li>24/7 customer support</li>
          </ul>
          <div style={{
            fontWeight: "500",
            color: "#1976d2"
          }}>
            <span role="img" aria-label="star">🌟</span>
            <span style={{ marginLeft: ".7rem" }}>
              Join thousands of happy riders—start your journey with BikeRide today!
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}