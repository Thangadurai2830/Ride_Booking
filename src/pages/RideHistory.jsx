import React, { useState } from "react";

const mockRides = [
  {
    id: "RIDE-1001",
    pickup: "MG Road, Bengaluru",
    drop: "Electronic City, Bengaluru",
    date: "2025-07-20",
    time: "09:30",
    rideType: "Standard",
    fare: 320,
    status: "Completed",
    driver: "Sunil Kumar",
  },
  {
    id: "RIDE-1002",
    pickup: "Indiranagar",
    drop: "Whitefield",
    date: "2025-07-22",
    time: "18:45",
    rideType: "Premium",
    fare: 580,
    status: "Completed",
    driver: "Anita Rao",
  },
  {
    id: "RIDE-1003",
    pickup: "Koramangala",
    drop: "Malleshwaram",
    date: "2025-07-25",
    time: "08:00",
    rideType: "Pool",
    fare: 150,
    status: "Cancelled",
    driver: "Rakesh Singh",
  },
];

export default function RideHistory() {
  const [rides, setRides] = useState(mockRides);
  const [filter, setFilter] = useState("all");

  const filteredRides =
    filter === "all"
      ? rides
      : rides.filter((ride) => ride.status === filter);

  return (
    <div className="ride-history-page" style={{ maxWidth: 700, margin: "2rem auto", padding: "1.5rem" }}>
      <h2 style={{ textAlign: "center" }}>Ride History</h2>
      <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        <label htmlFor="filter" style={{ marginRight: ".7rem" }}>Filter by Status:</label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "0.4rem", borderRadius: "4px" }}
        >
          <option value="all">All</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      {filteredRides.length === 0 ? (
        <div style={{ color: "#888", textAlign: "center", margin: "2rem 0" }}>
          No rides found for selected filter.
        </div>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fafafa" }}>
          <thead>
            <tr style={{ background: "#1976d2", color: "#fff" }}>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Ride ID</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Pickup</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Drop</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Date</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Time</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Type</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Fare (₹)</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Status</th>
              <th style={{ padding: "0.7rem", border: "1px solid #eee" }}>Driver</th>
            </tr>
          </thead>
          <tbody>
            {filteredRides.map((ride) => (
              <tr key={ride.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.id}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.pickup}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.drop}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.date}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.time}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.rideType}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.fare}</td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee", color: ride.status === "Cancelled" ? "#d32f2f" : "#388e3c", fontWeight: "bold" }}>
                  {ride.status}
                </td>
                <td style={{ padding: "0.7rem", border: "1px solid #eee" }}>{ride.driver}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: "2rem", textAlign: "center", color: "#555" }}>
        <p>
          Need help with a ride? <a href="/help" style={{ color: "#1976d2", textDecoration: "underline" }}>Contact support</a>
        </p>
      </div>
    </div>
  );
}