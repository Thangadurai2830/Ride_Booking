import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Dummy OTP and Social handlers for demonstration
const sendOtp = (contact) => {
  if (/^\d{10}$/.test(contact)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return true;
  return false;
};
const verifyOtp = (otp) => otp === "123456";

// Color palette and gradient for pro look
const GRADIENT_BG =
  "linear-gradient(110deg, #10163a 0%, #182d66 38%, #1a237e 58%, #1565c0 100%)";
const BUTTON_YELLOW = "#ffd600";
const BUTTON_GRAY = "#2c2c2c";

// Profile options (shown after login)
const profileOptions = [
  { label: "Profile", icon: "👤", link: "/profile" },
  { label: "Wallet", icon: "💳", link: "/wallet" },
  { label: "Activity", icon: "📈", link: "/activity" },
  { label: "Help", icon: "❓", link: "/help" },
  { label: "Update Profile", icon: "✏️", link: "/profile-update" },
];

export default function Login() {
  const [contact, setContact] = useState(""); // mobile or email
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleContactChange = (e) => {
    setContact(e.target.value);
    setError("");
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    setError("");
    if (!contact) {
      setError("Please enter your mobile number or email address.");
      return;
    }
    const isMobile = /^\d{10}$/.test(contact);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isMobile && !isEmail) {
      setError("Enter a valid 10-digit mobile number or email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (sendOtp(contact)) {
        setOtpSent(true);
      } else {
        setError("Failed to send OTP. Try again.");
      }
    }, 900);
  };

  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/, "").slice(0, 6));
    setError("");
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (verifyOtp(otp)) {
        setLoggedIn(true);
        setOtp("");
        setOtpSent(false);
        // Redirect logic, but we also show the profile options after login
        setTimeout(() => {
          if (location.state?.redirectTo) {
            navigate(location.state.redirectTo);
          } else {
            navigate("/rider");
          }
        }, 1800);
      } else {
        setError("Invalid OTP. Please try again.");
      }
    }, 900);
  };

  const handleSocialLogin = (provider) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLoggedIn(true);
      setOtp("");
      setOtpSent(false);
      setTimeout(() => {
        if (location.state?.redirectTo) {
          navigate(location.state.redirectTo);
        } else {
          navigate("/rider-dashboard");
        }
      }, 1800);
    }, 900);
  };

  // Profile dropdown menu on top right
  const ProfileMenu = () => (
    <div
      style={{
        position: "absolute",
        top: 18,
        right: 18,
        zIndex: 20,
        background: "#212121ee",
        borderRadius: "14px",
        boxShadow: "0 2px 18px #10163a55",
        padding: "1.1rem 1.1rem 1.2rem 1.1rem",
        minWidth: 185,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        border: "2.5px solid #ffd600"
      }}
    >
      <div style={{
        marginBottom: ".8rem",
        fontSize: "1.09rem",
        color: "#ffd600",
        fontWeight: "bold",
        letterSpacing: "0.5px"
      }}>
        Welcome!
      </div>
      {profileOptions.map((opt) => (
        <a
          key={opt.label}
          href={opt.link}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: ".8rem",
            fontSize: "1.07rem",
            color: "#ffd600",
            padding: ".5rem 0",
            textDecoration: "none",
            fontWeight: "bold",
            borderRadius: "7px",
            transition: "background .14s",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: "1.2rem" }}>{opt.icon}</span>
          {opt.label}
        </a>
      ))}
    </div>
  );

  return (
    <div
      className="login-page"
      style={{
        maxWidth: 420,
        margin: "2.7rem auto 2.7rem auto",
        padding: "2.8rem 2.2rem",
        borderRadius: "28px",
        boxShadow: "0 8px 32px 0 #10163a55",
        background: GRADIENT_BG,
        color: "#fff",
        position: "relative",
        minHeight: "580px"
      }}
    >
      {/* Profile options shown after login, top right corner */}
      {loggedIn && <ProfileMenu />}

      <h2 style={{
        textAlign: "center",
        fontWeight: "bold",
        letterSpacing: "1.2px",
        color: BUTTON_YELLOW,
        marginBottom: "2.2rem",
        fontSize: "2.1rem",
        textShadow: "0 1px 10px #10163a99",
      }}>
        Login
      </h2>
      {!loggedIn ? (
        <form
          onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
          style={{ display: "flex", flexDirection: "column", gap: "1.7rem" }}
        >
          {!otpSent ? (
            <>
              <div>
                <label htmlFor="contact" style={{
                  color: BUTTON_YELLOW,
                  fontWeight: "bold",
                  fontSize: "1.13rem"
                }}>Mobile number or Email:</label><br />
                <input
                  type="text"
                  name="contact"
                  id="contact"
                  value={contact}
                  onChange={handleContactChange}
                  required
                  placeholder="Enter mobile number or email"
                  style={{
                    width: "100%",
                    padding: "0.78rem",
                    borderRadius: "12px",
                    border: "none",
                    background: BUTTON_GRAY,
                    color: BUTTON_YELLOW,
                    fontWeight: "bold",
                    outline: "none",
                    fontSize: "1.11rem",
                    marginTop: "0.4rem",
                    boxShadow: "0 1px 4px #0003",
                    letterSpacing: "1px",
                    transition: "background .15s"
                  }}
                  autoComplete="username"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: BUTTON_YELLOW,
                  color: BUTTON_GRAY,
                  padding: "1.1rem",
                  border: "none",
                  borderRadius: "12px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  fontSize: "1.19rem",
                  boxShadow: "0 2px 18px #ffd60044",
                  transition: "background 0.2s",
                  marginTop: "0.5rem",
                  letterSpacing: "1px",
                }}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="otp" style={{
                  color: BUTTON_YELLOW,
                  fontWeight: "bold",
                  fontSize: "1.13rem"
                }}>Enter OTP:</label><br />
                <input
                  type="tel"
                  name="otp"
                  id="otp"
                  value={otp}
                  onChange={handleOtpChange}
                  required
                  maxLength={6}
                  placeholder="6-digit OTP"
                  style={{
                    width: "100%",
                    padding: "0.78rem",
                    borderRadius: "12px",
                    border: "none",
                    background: BUTTON_GRAY,
                    color: BUTTON_YELLOW,
                    fontWeight: "bold",
                    outline: "none",
                    fontSize: "1.18rem",
                    marginTop: "0.4rem",
                    letterSpacing: "8px",
                    boxShadow: "0 1px 4px #0003",
                    textAlign: "center",
                    transition: "background .15s"
                  }}
                  autoComplete="one-time-code"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: BUTTON_YELLOW,
                  color: BUTTON_GRAY,
                  padding: "1.1rem",
                  border: "none",
                  borderRadius: "12px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  fontSize: "1.19rem",
                  boxShadow: "0 2px 18px #ffd60044",
                  transition: "background 0.2s",
                  marginTop: "0.5rem",
                  letterSpacing: "1px",
                  textShadow: "0 1px 10px #10163a99",
                }}
              >
                {loading ? "Verifying..." : "Verify OTP & Login"}
              </button>
              <button
                type="button"
                disabled={loading}
                style={{
                  background: BUTTON_GRAY,
                  color: BUTTON_YELLOW,
                  padding: "1rem",
                  border: "none",
                  borderRadius: "12px",
                  cursor: loading ? "not-allowed" : "pointer",
                  marginTop: "0.1rem",
                  fontWeight: "bold",
                  fontSize: "1.09rem",
                  letterSpacing: ".5px",
                  textShadow: "0 1px 6px #10163a99",
                  boxShadow: "0 2px 8px #0003"
                }}
                onClick={() => { setOtpSent(false); setOtp(""); }}
              >
                Change mobile/email
              </button>
            </>
          )}
          {error && <div style={{ color: "#ff1744", marginTop: "0.5rem", textAlign: "center", fontWeight: "bold" }}>{error}</div>}
        </form>
      ) : (
        <div style={{
          marginTop: "5.5rem",
          marginBottom: "2.2rem",
          textAlign: "center",
          color: BUTTON_YELLOW,
          fontWeight: "bold",
          fontSize: "1.25rem",
        }}>
          Login successful! Profile options available above.
        </div>
      )}

      {/* Social Login */}
      {!loggedIn && (
        <div style={{ marginTop: "2.2rem", textAlign: "center" }}>
          <div style={{ marginBottom: "1rem", color: "#eee", fontSize: "1rem", letterSpacing: "0.5px" }}>
            Or continue with
          </div>
          <button
            onClick={() => handleSocialLogin("google")}
            style={{
              width: "100%",
              background: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "0.95rem",
              marginBottom: "0.6rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.6rem",
              cursor: "pointer",
              boxShadow: "0 2px 14px #0002",
              color: BUTTON_GRAY,
              fontSize: "1.07rem",
              transition: "background 0.18s"
            }}
            disabled={loading}
          >
            <img src="/assets/google.svg" alt="Google" style={{ width: 22, height: 22 }} />
            Continue with Google
          </button>
          <button
            onClick={() => handleSocialLogin("facebook")}
            style={{
              width: "100%",
              background: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "0.95rem",
              marginBottom: "0.6rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.6rem",
              cursor: "pointer",
              boxShadow: "0 2px 14px #0002",
              color: BUTTON_GRAY,
              fontSize: "1.07rem",
              transition: "background 0.18s"
            }}
            disabled={loading}
          >
            <img src="/assets/facebook.svg" alt="Facebook" style={{ width: 22, height: 22 }} />
            Continue with Facebook
          </button>
          <button
            onClick={() => handleSocialLogin("apple")}
            style={{
              width: "100%",
              background: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "0.95rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              gap: "0.6rem",
              cursor: "pointer",
              boxShadow: "0 2px 14px #0002",
              color: BUTTON_GRAY,
              fontSize: "1.07rem",
              transition: "background 0.18s"
            }}
            disabled={loading}
          >
            <img src="/assets/apple.svg" alt="Apple" style={{ width: 22, height: 22 }} />
            Continue with Apple
          </button>
        </div>
      )}

      {/* Footer links */}
      {!loggedIn && (
        <>
          <div style={{
            marginTop: "1.7rem",
            textAlign: "center",
            color: BUTTON_YELLOW,
            fontWeight: "bold",
            fontSize: "1.07rem"
          }}>
            Don't have an account? <a href="/signup" style={{ color: BUTTON_YELLOW, textDecoration: "underline" }}>Sign Up</a>
          </div>
          <div style={{
            marginTop: "1.1rem",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "1.01rem"
          }}>
            <a href="/help" style={{ color: BUTTON_YELLOW, textDecoration: "underline" }}>Need help?</a>
          </div>
        </>
      )}
    </div>
  );
}