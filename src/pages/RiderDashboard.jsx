import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// For demo: Rider name
const riderName = "Thangadurai2830";

// Mock rides
const mockUpcomingRides = [
  {
    id: "RIDE-1010",
    pickup: "JP Nagar",
    drop: "Koramangala",
    date: "2025-07-27",
    time: "09:00",
    rideType: "Standard",
    status: "Scheduled",
    driver: "Amit Kumar",
    fare: 280,
  },
];

const mockRecentRides = [
  {
    id: "RIDE-1008",
    pickup: "BTM Layout",
    drop: "Indiranagar",
    date: "2025-07-24",
    time: "11:30",
    rideType: "Premium",
    status: "Completed",
    driver: "Priya Singh",
    fare: 450,
  },
  {
    id: "RIDE-1007",
    pickup: "HSR Layout",
    drop: "MG Road",
    date: "2025-07-23",
    time: "17:00",
    rideType: "Standard",
    status: "Completed",
    driver: "Ramesh Gupta",
    fare: 220,
  },
];

// Profile dropdown options with icons
const profileOptions = [
  { label: "Profile", icon: <span style={{ color: "#8d4fff", fontSize: "1.4em", marginRight: "0.8em" }}>🧑‍💼</span>, link: "/profile" },
  { label: "Wallet", icon: <span style={{ color: "#33c4ff", fontSize: "1.3em", marginRight: "0.8em" }}>🧾</span>, link: "/Wallet" },
  { label: "Activity", icon: <span style={{ color: "#b265ff", fontSize: "1.3em", marginRight: "0.8em" }}>📊</span>, link: "/ActivityLog" },
  { label: "Help", icon: <span style={{ color: "#ff3578", fontSize: "1.3em", marginRight: "0.8em" }}>❓</span>, link: "/help" },
  { label: "Update Profile", icon: <span style={{ color: "#ff814c", fontSize: "1.3em", marginRight: "0.8em" }}>✏️</span>, link: "/profile-update" },
];

export default function RiderDashboard() {
  const [upcomingRides] = useState(mockUpcomingRides);
  const [recentRides] = useState(mockRecentRides);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  // Logout logic: clear session and redirect
  const handleLogout = () => {
    // Add your session clearing logic here (e.g. context, localStorage)
    navigate("/login");
  };

  // Profile menu for right-top corner
  const ProfileMenu = () => (
    showProfileMenu && (
      <div
        style={{
          position: "absolute",
          top: 68,
          right: 12,
          zIndex: 20,
          background: "#292929",
          borderRadius: "18px",
          boxShadow: "0 3px 24px #10163a77",
          padding: "1.4rem 1.2rem 1.6rem 1.2rem",
          minWidth: 220,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          border: "2.5px solid #ffd600"
        }}
        onMouseLeave={() => setShowProfileMenu(false)}
      >
        <div style={{
          marginBottom: ".8rem",
          fontSize: "1.18rem",
          color: "#ffd600",
          fontWeight: "bold",
          letterSpacing: "0.5px"
        }}>
          Welcome, {riderName}!
        </div>
        {profileOptions.map((opt) => (
          <button
            key={opt.label}
            onClick={() => {
              setShowProfileMenu(false);
              navigate(opt.link);
            }}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: ".8rem",
              fontSize: "1.15rem",
              color: "#ffd600",
              padding: ".6rem 0",
              fontWeight: "bold",
              borderRadius: "9px",
              background: "none",
              border: "none",
              cursor: "pointer",
              transition: "background .14s",
              marginBottom: "0.1em"
            }}
          >
            {opt.icon}
            {opt.label}
          </button>
        ))}
        <button
          onClick={handleLogout}
          style={{
            marginTop: "1.1rem",
            background: "#e53935",
            color: "#fff",
            border: "none",
            borderRadius: "11px",
            padding: "0.9rem 1rem",
            fontWeight: "bold",
            fontSize: "1.17rem",
            cursor: "pointer",
            boxShadow: "0 2px 8px #e5393544",
            width: "100%",
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
          }}
        >
          <span style={{
            fontSize: "1.35em",
            color: "#ffbe7b",
            marginRight: "0.7em"
          }}>🪪</span>
          Logout
        </button>
      </div>
    )
  );

  return (
    <div style={{ position: "relative" }}>
      {/* No Navbar: Just profile button & menu */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        position: "relative",
        minHeight: "68px",
        padding: "0 2.5rem",
      }}>
        <span style={{ color: "#ffd600", fontWeight: "bold", fontSize: "1.11rem", marginRight: ".3rem" }}>
          {riderName}
        </span>
        <button
          onClick={() => setShowProfileMenu((v) => !v)}
          style={{
            background: "#ffd600",
            border: "2px solid #fff",
            color: "#1a237e",
            borderRadius: "100%",
            width: 44,
            height: 44,
            fontSize: "1.35rem",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 8px #ffd60055"
          }}
          title="Profile"
        >
          👤
        </button>
        <ProfileMenu />
      </div>

      <div className="rider-dashboard" style={{ maxWidth: 900, margin: "2rem auto", padding: "1.5rem" }}>
        <h2 style={{ textAlign: "center", fontWeight: "bold", fontSize: "2rem", color: "#1976d2" }}>Rider Dashboard</h2>
        <div style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "2rem"
        }}>
          <Link to="/ride-booking">
            <button
              style={{
                background: "#1976d2",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Book a Ride
            </button>
          </Link>
          <Link to="/ride-history">
            <button
              style={{
                background: "#388e3c",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Ride History
            </button>
          </Link>
          <Link to="/profile">
            <button
              style={{
                background: "#0288d1",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Profile
            </button>
          </Link>
          <Link to="/Wallet">
            <button
              style={{
                background: "#fbc02d",
                color: "#222",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Wallet
            </button>
          </Link>
          <Link to="/ActivityLog">
            <button
              style={{
                background: "#6a1b9a",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Activity
            </button>
          </Link>
          <Link to="/profile-update">
            <button
              style={{
                background: "#1565c0",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Update Profile
            </button>
          </Link>
          <Link to="/help">
            <button
              style={{
                background: "#d32f2f",
                color: "#fff",
                padding: "1rem 2.5rem",
                border: "none",
                borderRadius: "6px",
                fontSize: "1.1rem",
                cursor: "pointer",
                marginBottom: "1rem",
                fontWeight: "bold"
              }}
            >
              Help
            </button>
          </Link>
        </div>
        <section style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "#1976d2", marginBottom: "1rem" }}>Upcoming Ride</h3>
          {upcomingRides.length === 0 ? (
            <div style={{ color: "#888", textAlign: "center" }}>No upcoming rides.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", background: "#f1f8e9" }}>
              <thead>
                <tr style={{ background: "#1976d2", color: "#fff" }}>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Ride ID</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Pickup</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Drop</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Date</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Time</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Type</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Driver</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Fare (₹)</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {upcomingRides.map((ride) => (
                  <tr key={ride.id}>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.id}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.pickup}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.drop}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.date}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.time}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.rideType}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.driver}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.fare}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee", color: "#0288d1", fontWeight: "bold" }}>{ride.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section>
          <h3 style={{ color: "#388e3c", marginBottom: "1rem" }}>Recent Rides</h3>
          {recentRides.length === 0 ? (
            <div style={{ color: "#888", textAlign: "center" }}>No recent rides.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", background: "#fffde7" }}>
              <thead>
                <tr style={{ background: "#388e3c", color: "#fff" }}>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Ride ID</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Pickup</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Drop</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Date</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Time</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Type</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Driver</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Fare (₹)</th>
                  <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRides.map((ride) => (
                  <tr key={ride.id}>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.id}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.pickup}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.drop}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.date}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.time}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.rideType}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.driver}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{ride.fare}</td>
                    <td style={{ padding: ".7rem", border: "1px solid #eee", color: ride.status === "Completed" ? "#388e3c" : "#d32f2f", fontWeight: "bold" }}>{ride.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <div style={{ marginTop: "2rem", textAlign: "center", color: "#555" }}>
          <p>
            Need help? <Link to="/help" style={{ color: "#1976d2", textDecoration: "underline" }}>Visit support page</Link>
          </p>
        </div>
      </div>
    </div>
  );
}