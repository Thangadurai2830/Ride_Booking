import React, { useState } from "react";

const initialProfile = {
  name: "",
  phone: "",
  email: "",
  vehicleNumber: "",
  vehicleType: "",
  experience: "",
};

export default function DriverProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSuccess(false);
    setError("");
  };

  const handleEdit = () => {
    setEditing(true);
    setSuccess(false);
    setError("");
  };

  const handleCancel = () => {
    setEditing(false);
    setProfile(initialProfile); // Optional: Reset to initial or fetched profile
    setSuccess(false);
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    // Simple validation
    if (!profile.name || !profile.phone || !profile.vehicleNumber) {
      setError("Please fill all required fields.");
      return;
    }
    setError("");
    setSuccess(false);

    // Simulate API call
    setTimeout(() => {
      setEditing(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className="driver-profile-page" style={{ maxWidth: 480, margin: "2rem auto" }}>
      <h2>Driver Profile</h2>
      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        <div>
          <label>
            Name<span style={{ color: "red" }}>*</span>:
          </label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            disabled={!editing}
            required
          />
        </div>
        <div>
          <label>
            Phone<span style={{ color: "red" }}>*</span>:
          </label>
          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            disabled={!editing}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
        <div>
          <label>
            Vehicle Number<span style={{ color: "red" }}>*</span>:
          </label>
          <input
            type="text"
            name="vehicleNumber"
            value={profile.vehicleNumber}
            onChange={handleChange}
            disabled={!editing}
            required
          />
        </div>
        <div>
          <label>Vehicle Type:</label>
          <input
            type="text"
            name="vehicleType"
            value={profile.vehicleType}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
        <div>
          <label>Experience (years):</label>
          <input
            type="number"
            name="experience"
            value={profile.experience}
            onChange={handleChange}
            disabled={!editing}
            min="0"
          />
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          {!editing ? (
            <button type="button" onClick={handleEdit} style={{ background: "#1976d2", color: "#fff", padding: "0.5rem 1rem", border: "none", borderRadius: "4px" }}>
              Edit Profile
            </button>
          ) : (
            <>
              <button type="submit" style={{ background: "#388e3c", color: "#fff", padding: "0.5rem 1rem", border: "none", borderRadius: "4px" }}>
                Save
              </button>
              <button type="button" onClick={handleCancel} style={{ background: "#d32f2f", color: "#fff", padding: "0.5rem 1rem", border: "none", borderRadius: "4px" }}>
                Cancel
              </button>
            </>
          )}
        </div>
        {success && <div style={{ color: "green" }}>Profile updated successfully!</div>}
        {error && <div style={{ color: "red" }}>{error}</div>}
      </form>
    </div>
  );
}