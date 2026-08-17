import React from "react";
import { useNavigate } from "react-router-dom";


// For demo: Driver name
const driverName = "Thangadurai2830";

// Mock upcoming and recent trips
const mockUpcomingTrips = [
  {
    id: "TRIP-2010",
    pickup: "Electronic City",
    drop: "Whitefield",
    date: "2025-07-28",
    time: "07:30",
    vehicle: "Yamaha FZ",
    status: "Scheduled",
    rider: "Venkat Ram",
    fare: 350,
    pickupLat: 12.8486,
    pickupLng: 77.6641,
    dropLat: 12.9698,
    dropLng: 77.7496,
  },
];

const mockRecentTrips = [
  {
    id: "TRIP-2008",
    pickup: "Bannerghatta",
    drop: "BTM Layout",
    date: "2025-07-25",
    time: "10:00",
    vehicle: "Honda Shine",
    status: "Completed",
    rider: "Arun Kumar",
    fare: 260,
    pickupLat: 12.8656,
    pickupLng: 77.6101,
    dropLat: 12.9166,
    dropLng: 77.6101,
  },
  {
    id: "TRIP-2007",
    pickup: "Jayanagar",
    drop: "Majestic",
    date: "2025-07-24",
    time: "15:00",
    vehicle: "Bajaj Pulsar",
    status: "Completed",
    rider: "Priya Raj",
    fare: 170,
    pickupLat: 12.9250,
    pickupLng: 77.5938,
    dropLat: 12.9766,
    dropLng: 77.6033,
  },
];

// Dashboard button styles
const btnStyles = {
  newTrip: {
    background: "#ff9800",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #ff980055"
  },
  tripHistory: {
    background: "#43a047",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #43a04755"
  },
  profile: {
    background: "#1976d2",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #1976d255"
  },
  wallet: {
    background: "#ffd600",
    color: "#222",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #ffd60055"
  },
  activity: {
    background: "#8e24aa",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #8e24aa55"
  },
  updateProfile: {
    background: "#1976d2",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #1976d255"
  },
  help: {
    background: "#e53935",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #e5393555"
  },
  bankDetails: {
    background: "#ff9800",
    color: "#222",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #ff980055"
  },
  withdraw: {
    background: "#43a047",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #43a04755"
  },
  documentUpdate: {
    background: "#9e9e9e",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #9e9e9e55"
  },
  driverRequest: {
    background: "#26a69a",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #26a69a55"
  },
  map: {
    background: "#3880ff",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.16rem",
    border: "none",
    borderRadius: "12px",
    padding: "1.1rem 2.1rem",
    margin: "0.6rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #3880ff55"
  }
};

export default function DriverDashboard() {
  const navigate = useNavigate();

  // Button click handlers
  const handleNavigate = (route) => navigate(route);

  // Google Maps view for a trip
  const openGoogleMap = (lat, lng) => {
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "#fff" }}>
      {/* Top right driver name */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 44,
          zIndex: 10,
          color: "#ffd600",
          fontWeight: "bold",
          fontSize: "1.5rem",
        }}
      >
        {driverName}
      </div>

      {/* Dashboard Title */}
      <h2
        style={{
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "2.7rem",
          marginTop: "4.4rem",
          marginBottom: "2.8rem",
          color: "#1976d2",
          letterSpacing: "1.2px"
        }}
      >
        Driver Dashboard
      </h2>

      {/* Dashboard buttons as grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto 2.5rem auto",
          gap: "0.5rem"
        }}
      >
        <button style={btnStyles.newTrip} onClick={() => handleNavigate("/new-trip")}>
          New Trip
        </button>
        <button style={btnStyles.tripHistory} onClick={() => handleNavigate("/trip-history")}>
          Trip History
        </button>
        <button style={btnStyles.profile} onClick={() => handleNavigate("/driver-profile")}>
          Profile
        </button>
        <button style={btnStyles.wallet} onClick={() => handleNavigate("/driver-wallet")}>
          Wallet
        </button>
        <button style={btnStyles.activity} onClick={() => handleNavigate("/DriverActivityLog")}>
          Activity
        </button>
        <button style={btnStyles.updateProfile} onClick={() => handleNavigate("/driver-profile-update")}>
          Update Profile
        </button>
        <button style={btnStyles.help} onClick={() => handleNavigate("/driver-help")}>
          Help
        </button>
        <button style={btnStyles.bankDetails} onClick={() => handleNavigate("/driver-bank-details")}>
          Upload Bank Details
        </button>
        <button style={btnStyles.withdraw} onClick={() => handleNavigate("/driver-withdraw-amount")}>
          Withdraw Amount
        </button>
        <button style={btnStyles.documentUpdate} onClick={() => handleNavigate("/driver-document-update")}>
          Document Update
        </button>
        <button style={btnStyles.driverRequest} onClick={() => handleNavigate("/driver-request")}>
          Driver Request
        </button>
        <button style={btnStyles.map} onClick={() => {
          // For demo: open first upcoming trip pickup location
          if (mockUpcomingTrips.length) {
            openGoogleMap(mockUpcomingTrips[0].pickupLat, mockUpcomingTrips[0].pickupLng);
          } else {
            alert("No upcoming trip location available.");
          }
        }}>
          View Google Map Location
        </button>
      </div>

      {/* Upcoming Trips Section */}
      <section style={{ marginBottom: "2rem" }}>
        <h3 style={{ color: "#1976d2", marginBottom: "1rem", fontWeight: "bold", fontSize: "1.3rem", marginLeft: "2.2rem" }}>
          Upcoming Trip
        </h3>
        {mockUpcomingTrips.length === 0 ? (
          <div style={{ color: "#888", textAlign: "center" }}>No upcoming trips.</div>
        ) : (
          <table style={{ width: "90%", margin: "0 auto", borderCollapse: "collapse", background: "#f1f8e9", borderRadius: "13px", overflow: "hidden" }}>
            <thead>
              <tr style={{ background: "#1976d2", color: "#fff" }}>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Trip ID</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Pickup</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Drop</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Date</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Time</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Vehicle</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Rider</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Fare (₹)</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Status</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Map</th>
              </tr>
            </thead>
            <tbody>
              {mockUpcomingTrips.map((trip) => (
                <tr key={trip.id}>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.id}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.pickup}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.drop}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.date}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.time}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.vehicle}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.rider}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.fare}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee", color: "#0288d1", fontWeight: "bold" }}>{trip.status}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>
                    <button
                      style={{
                        background: "#3880ff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 1rem",
                        cursor: "pointer",
                        fontWeight: "bold"
                      }}
                      onClick={() => openGoogleMap(trip.pickupLat, trip.pickupLng)}
                    >
                      View Map
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      {/* Recent Trips Section */}
      <section>
        <h3 style={{ color: "#43a047", marginBottom: "1rem", fontWeight: "bold", fontSize: "1.3rem", marginLeft: "2.2rem" }}>
          Recent Trips
        </h3>
        {mockRecentTrips.length === 0 ? (
          <div style={{ color: "#888", textAlign: "center" }}>No recent trips.</div>
        ) : (
          <table style={{ width: "90%", margin: "0 auto", borderCollapse: "collapse", background: "#fffde7", borderRadius: "13px", overflow: "hidden" }}>
            <thead>
              <tr style={{ background: "#43a047", color: "#fff" }}>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Trip ID</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Pickup</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Drop</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Date</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Time</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Vehicle</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Rider</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Fare (₹)</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Status</th>
                <th style={{ padding: ".7rem", border: "1px solid #eee" }}>Map</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentTrips.map((trip) => (
                <tr key={trip.id}>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.id}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.pickup}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.drop}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.date}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.time}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.vehicle}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.rider}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>{trip.fare}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee", color: trip.status === "Completed" ? "#43a047" : "#e53935", fontWeight: "bold" }}>{trip.status}</td>
                  <td style={{ padding: ".7rem", border: "1px solid #eee" }}>
                    <button
                      style={{
                        background: "#3880ff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 1rem",
                        cursor: "pointer",
                        fontWeight: "bold"
                      }}
                      onClick={() => openGoogleMap(trip.pickupLat, trip.pickupLng)}
                    >
                      View Map
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <div style={{ marginTop: "2rem", textAlign: "center", color: "#555" }}>
        <p>
          Need help? <span style={{ color: "#1976d2", textDecoration: "underline", cursor: "pointer" }} onClick={() => handleNavigate("/driver-help")}>Visit support page</span>
        </p>
      </div>
    </div>
  );
}