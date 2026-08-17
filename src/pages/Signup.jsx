import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Theme colors
const NAV_BG =
  "linear-gradient(90deg, #1a237e 0%, #212121 55%, #1565c0 100%)";
const ACCENT_YELLOW = "#ffd600";
const ACCENT_GREEN = "#43a047";
const ACCENT_BLUE = "#1976d2";
const BUTTON_GRAY = "#212121";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    contact: "", // mobile or email
  });
  const [error, setError] = useState("");
  const [socialLoading, setSocialLoading] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const validateForm = () => {
    if (!form.name || !form.contact) {
      setError("Please fill in all required fields.");
      return false;
    }
    const isMobile = /^\d{10}$/.test(form.contact);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact);
    if (!isMobile && !isEmail) {
      setError("Enter a valid 10-digit mobile number or email address.");
      return false;
    }
    return true;
  };

  const handleSocialLogin = (provider) => {
    if (!validateForm()) return;
    setSocialLoading(provider);
    setTimeout(() => {
      setSocialLoading("");
      navigate("/login");
    }, 1200);
  };

  const handleSignup = () => {
    if (!validateForm()) return;
    navigate("/login");
  };

  return (
    <div
      style={{
        maxWidth: 440,
        margin: "2rem auto",
        padding: "2.5rem 2rem",
        borderRadius: "16px",
        boxShadow: "0 4px 24px 0 #1a237e44",
        background: NAV_BG,
        color: "#fff",
        backdropFilter: "blur(6px)",
        position: "relative",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontWeight: "bold",
          letterSpacing: "1px",
          color: ACCENT_YELLOW,
          marginBottom: "2rem",
          fontSize: "1.6rem",
        }}
      >
        Create Account
      </h2>
      <form
        style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
        onSubmit={e => e.preventDefault()}
      >
        <div>
          <label htmlFor="name" style={{ color: ACCENT_YELLOW }}>
            Name<span style={{ color: ACCENT_GREEN }}>*</span>:
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: ".7rem",
              borderRadius: "7px",
              border: "none",
              background: "#212121cc",
              color: ACCENT_YELLOW,
              fontWeight: "bold",
              outline: "none",
              fontSize: "1rem",
              marginTop: "0.3rem",
              boxShadow: "0 1px 4px #0003",
            }}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="contact" style={{ color: ACCENT_YELLOW }}>
            Mobile number or Email<span style={{ color: ACCENT_GREEN }}>*</span>:
          </label>
          <input
            type="text"
            name="contact"
            id="contact"
            value={form.contact}
            onChange={handleChange}
            required
            placeholder="Enter mobile number or email"
            style={{
              width: "100%",
              padding: "0.7rem",
              borderRadius: "7px",
              border: "none",
              background: "#212121cc",
              color: ACCENT_YELLOW,
              fontWeight: "bold",
              outline: "none",
              fontSize: "1rem",
              marginTop: "0.3rem",
              boxShadow: "0 1px 4px #0003",
            }}
            autoComplete="username"
          />
        </div>
        {error && (
          <div
            style={{
              color: ACCENT_YELLOW,
              marginTop: ".5rem",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}
        <button
          type="button"
          onClick={handleSignup}
          style={{
            background: ACCENT_GREEN,
            color: "#fff",
            padding: "0.85rem",
            border: "none",
            borderRadius: "7px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "1rem",
            boxShadow: "0 2px 8px #43a04788",
            marginTop: "0.3rem",
            transition: "background 0.2s",
          }}
        >
          Sign Up
        </button>
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <button
            type="button"
            onClick={() => handleSocialLogin("google")}
            disabled={!!socialLoading}
            style={{
              width: "100%",
              background: "#fff",
              border: socialLoading === "google" ? `2px solid ${ACCENT_YELLOW}` : "none",
              borderRadius: "7px",
              padding: "0.85rem 0",
              marginBottom: "0.6rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.7rem",
              cursor: socialLoading ? "not-allowed" : "pointer",
              boxShadow: "0 2px 8px #1565c088",
              color: BUTTON_GRAY,
              fontSize: "1rem",
              transition: "background 0.18s",
            }}
          >
            <img src="/assets/google.svg" alt="Google" style={{ width: 24, height: 24 }} />
            {socialLoading === "google" ? "Continuing..." : "Continue with Google"}
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin("facebook")}
            disabled={!!socialLoading}
            style={{
              width: "100%",
              background: "#fff",
              border: socialLoading === "facebook" ? `2px solid ${ACCENT_YELLOW}` : "none",
              borderRadius: "7px",
              padding: "0.85rem 0",
              marginBottom: "0.6rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.7rem",
              cursor: socialLoading ? "not-allowed" : "pointer",
              boxShadow: "0 2px 8px #1565c088",
              color: BUTTON_GRAY,
              fontSize: "1rem",
              transition: "background 0.18s",
            }}
          >
            <img src="/assets/facebook.svg" alt="Facebook" style={{ width: 24, height: 24 }} />
            {socialLoading === "facebook" ? "Continuing..." : "Continue with Facebook"}
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin("apple")}
            disabled={!!socialLoading}
            style={{
              width: "100%",
              background: "#fff",
              border: socialLoading === "apple" ? `2px solid ${ACCENT_YELLOW}` : "none",
              borderRadius: "7px",
              padding: "0.85rem 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.7rem",
              cursor: socialLoading ? "not-allowed" : "pointer",
              boxShadow: "0 2px 8px #1565c088",
              color: BUTTON_GRAY,
              fontSize: "1rem",
              transition: "background 0.18s",
            }}
          >
            <img src="/assets/apple.svg" alt="Apple" style={{ width: 24, height: 24 }} />
            {socialLoading === "apple" ? "Continuing..." : "Continue with Apple"}
          </button>
        </div>
      </form>
      <div
        style={{
          marginTop: "1.5rem",
          textAlign: "center",
          color: ACCENT_YELLOW,
        }}
      >
        Already have an account?{" "}
        <a
          href="/login"
          style={{ color: ACCENT_BLUE, textDecoration: "underline" }}
        >
          Login
        </a>
      </div>
    </div>
  );
}