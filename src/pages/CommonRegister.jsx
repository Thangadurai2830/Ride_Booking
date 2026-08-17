import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Theme colors
const NAV_BG =
  "linear-gradient(90deg, #1a237e 0%, #212121 55%, #1565c0 100%)";
const ACCENT_YELLOW = "#ffd600";
const ACCENT_GREEN = "#43a047";
const ACCENT_BLUE = "#1976d2";
const BUTTON_GRAY = "#212121";

const roles = [
  { value: "bike-driver", label: "Bike Driver", icon: "🚴‍♂️" },
  { value: "car-driver", label: "Car Driver", icon: "🚗" },
  { value: "auto-driver", label: "Auto Driver", icon: "🛺" },
  { value: "employee-shift-cab", label: "Employee Shift Cab", icon: "🚐" },
];

const languages = [
  { value: "en", label: "English" },
  { value: "ta", label: "தமிழ்" },
  { value: "hi", label: "हिन्दी" },
  { value: "te", label: "తెలుగు" },
  { value: "kn", label: "ಕನ್ನಡ" },
];

const docFields = [
  { name: "license", label: "Driver's License", accept: ".jpg,.jpeg,.png,.pdf" },
  { name: "pan", label: "PAN Card", accept: ".jpg,.jpeg,.png,.pdf" },
  { name: "rc", label: "Vehicle RC", accept: ".jpg,.jpeg,.png,.pdf" },
  { name: "photo", label: "Your Photo", accept: ".jpg,.jpeg,.png" },
];

export default function CommonRegister() {
  const [step, setStep] = useState("chooseRole");
  const [role, setRole] = useState("");
  const [language, setLanguage] = useState("");
  const [contact, setContact] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [docs, setDocs] = useState({
    license: null,
    pan: null,
    rc: null,
    photo: null,
  });
  const [uploadError, setUploadError] = useState("");
  const navigate = useNavigate();

  // Step 1: Role Selection
  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setError("");
    setTimeout(() => setStep("language"), 500);
  };

  // Step 2: Language Selection
  const handleLanguageSelect = (e) => {
    setLanguage(e.target.value);
    setError("");
    setTimeout(() => setStep("contact"), 400);
  };

  // Step 3: Contact (Mobile/Email)
  const handleContactChange = (e) => {
    setContact(e.target.value);
    setError("");
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    const isMobile = /^\d{10}$/.test(contact);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isMobile && !isEmail) {
      setError("Enter a valid 10-digit mobile number or email address.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setLoading(false);
    }, 900);
  };

  // Step 4: OTP Verification
  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/, "").slice(0, 6));
    setError("");
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp !== "123456") {
      setError("Invalid OTP. Please enter 123456 as dummy OTP.");
      return;
    }
    setError("");
    setTimeout(() => setStep("terms"), 500);
  };

  // Step 5: Terms & Conditions
  const handleTermsAccept = (e) => {
    setTermsAccepted(e.target.checked);
    setError("");
  };
  const handleTermsContinue = () => {
    if (!termsAccepted) {
      setError("Please accept the terms and conditions to proceed.");
      return;
    }
    setError("");
    setTimeout(() => setStep("document"), 500);
  };

  // Step 6: Document Upload (manual upload)
  const handleFileChange = (e, field) => {
    setDocs((prev) => ({
      ...prev,
      [field]: e.target.files[0] || null,
    }));
    setUploadError("");
  };

  const handleUploadDocs = (e) => {
    e.preventDefault();
    // Validate all fields
    let missing = [];
    docFields.forEach((field) => {
      if (!docs[field.name]) {
        missing.push(field.label);
      }
    });
    if (missing.length) {
      setUploadError(`Please upload: ${missing.join(", ")}`);
      return;
    }
    setUploadError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Redirect to DriverDashboard after upload
      navigate("/driver");
    }, 1200);
  };

  // UI for Step 1: Role Selection
  if (step === "chooseRole") {
    return (
      <div
        style={{
          maxWidth: 540,
          margin: "2rem auto",
          padding: "2.5rem 2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 24px 0 #1a237e44",
          background: NAV_BG,
          color: "#fff",
          backdropFilter: "blur(6px)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontWeight: "bold",
            letterSpacing: "1px",
            color: ACCENT_YELLOW,
            marginBottom: "2rem",
            fontSize: "1.8rem",
          }}
        >
          Who are you registering as?
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2rem",
            margin: "2rem 0",
          }}
        >
          {roles.map((r) => (
            <button
              key={r.value}
              onClick={() => handleRoleSelect(r.value)}
              style={{
                background: "#fff",
                color: BUTTON_GRAY,
                borderRadius: "18px",
                border: "none",
                padding: "2.4rem 0 2rem 0",
                fontWeight: "bold",
                fontSize: "1.2rem",
                boxShadow: "0 2px 8px #1565c088",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1.1rem",
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: "2.5rem" }}>{r.icon}</span>
              {r.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: "2rem", textAlign: "center", color: "#fff", fontSize: ".95rem" }}>
          <span style={{ fontWeight: "bold", color: ACCENT_YELLOW }}>Step 1:</span> Select your registration type.
        </div>
      </div>
    );
  }

  // UI for Step 2: Language Selection
  if (step === "language") {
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
        }}
      >
        <h2 style={{ color: ACCENT_YELLOW, textAlign: "center", fontWeight: "bold", marginBottom: "2rem" }}>
          Select Language
        </h2>
        <select
          value={language}
          onChange={handleLanguageSelect}
          style={{
            width: "100%",
            padding: "1rem",
            borderRadius: "7px",
            border: "none",
            background: "#212121cc",
            color: ACCENT_YELLOW,
            fontWeight: "bold",
            fontSize: "1.15rem",
            marginBottom: "1.5rem",
            boxShadow: "0 1px 4px #0003",
          }}
        >
          <option value="">-- Choose Language --</option>
          {languages.map((lang) => (
            <option key={lang.value} value={lang.value} style={{ color: BUTTON_GRAY }}>
              {lang.label}
            </option>
          ))}
        </select>
        <div style={{ textAlign: "center", color: ACCENT_YELLOW, fontSize: ".95rem" }}>
          <span style={{ fontWeight: "bold" }}>Step 2:</span> Choose your preferred language.
        </div>
      </div>
    );
  }

  // UI for Step 3: Contact & OTP
  if (step === "contact") {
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
        }}
      >
        <h2 style={{ color: ACCENT_YELLOW, textAlign: "center", fontWeight: "bold", marginBottom: "2rem" }}>
          Enter Mobile Number or Email
        </h2>
        <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {!otpSent ? (
            <>
              <input
                type="text"
                name="contact"
                value={contact}
                onChange={handleContactChange}
                required
                placeholder="Enter mobile number or email"
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "7px",
                  border: "none",
                  background: "#212121cc",
                  color: ACCENT_YELLOW,
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  marginTop: "0.3rem",
                  boxShadow: "0 1px 4px #0003",
                }}
                autoComplete="username"
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: ACCENT_GREEN,
                  color: "#fff",
                  padding: "0.85rem",
                  border: "none",
                  borderRadius: "7px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  boxShadow: "0 2px 8px #43a04788",
                  marginTop: "0.3rem",
                  transition: "background 0.2s",
                }}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </>
          ) : (
            <>
              <input
                type="tel"
                name="otp"
                value={otp}
                onChange={handleOtpChange}
                required
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "7px",
                  border: "none",
                  background: "#212121cc",
                  color: ACCENT_YELLOW,
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  marginTop: "0.3rem",
                  letterSpacing: "4px",
                  boxShadow: "0 1px 4px #0003",
                }}
                autoComplete="one-time-code"
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: ACCENT_GREEN,
                  color: "#fff",
                  padding: "0.85rem",
                  border: "none",
                  borderRadius: "7px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  boxShadow: "0 2px 8px #43a04788",
                  marginTop: "0.3rem",
                  transition: "background 0.2s",
                }}
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </>
          )}
          {error && (
            <div style={{ color: ACCENT_YELLOW, marginTop: ".5rem", textAlign: "center" }}>
              {error}
            </div>
          )}
        </form>
        <div style={{ textAlign: "center", color: ACCENT_YELLOW, fontSize: ".95rem", marginTop: "1rem" }}>
          <span style={{ fontWeight: "bold" }}>Step 3:</span> Verify your contact via OTP (dummy: 123456).
        </div>
      </div>
    );
  }

  // UI for Step 4: Terms & Conditions
  if (step === "terms") {
    return (
      <div
        style={{
          maxWidth: 430,
          margin: "2rem auto",
          padding: "2.5rem 2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 24px 0 #1a237e44",
          background: NAV_BG,
          color: "#fff",
        }}
      >
        <h2 style={{ color: ACCENT_YELLOW, textAlign: "center", fontWeight: "bold", marginBottom: "1.2rem" }}>
          Terms & Conditions
        </h2>
        <div
          style={{
            background: "#21212188",
            borderRadius: "10px",
            padding: "1.2rem",
            marginBottom: "1.2rem",
            color: "#ffd600",
            fontSize: "1rem",
            maxHeight: "180px",
            overflowY: "auto",
          }}
        >
          <ul style={{ paddingLeft: "1.6rem" }}>
            <li>All information provided is accurate and up to date.</li>
            <li>You agree to abide by local traffic and transport regulations.</li>
            <li>Your documents will be securely stored and verified.</li>
            <li>Company is not liable for misuse of platform or fraudulent activity.</li>
          </ul>
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "0.8rem", color: ACCENT_GREEN, marginBottom: "1.2rem" }}>
          <input type="checkbox" checked={termsAccepted} onChange={handleTermsAccept} />
          I accept the terms and conditions
        </label>
        <button
          type="button"
          onClick={handleTermsContinue}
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
          Continue
        </button>
        {error && (
          <div style={{ color: ACCENT_YELLOW, marginTop: ".7rem", textAlign: "center" }}>
            {error}
          </div>
        )}
        <div style={{ textAlign: "center", color: ACCENT_YELLOW, fontSize: ".95rem", marginTop: "1rem" }}>
          <span style={{ fontWeight: "bold" }}>Step 4:</span> Read & accept terms to continue.
        </div>
      </div>
    );
  }

  // UI for Step 5: Document Upload (manual, all options shown)
  if (step === "document") {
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
        }}
      >
        <h2 style={{ color: ACCENT_YELLOW, textAlign: "center", fontWeight: "bold", marginBottom: "1.2rem" }}>
          Upload Documents
        </h2>
        <form
          onSubmit={handleUploadDocs}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.3rem",
          }}
        >
          {docFields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                style={{
                  color: ACCENT_YELLOW,
                  fontWeight: "bold",
                  marginBottom: "0.3rem",
                }}
              >
                {field.label} <span style={{ color: ACCENT_GREEN }}>*</span>:
              </label>
              <input
                type="file"
                id={field.name}
                name={field.name}
                accept={field.accept}
                onChange={(e) => handleFileChange(e, field.name)}
                style={{
                  width: "100%",
                  background: "#212121cc",
                  color: ACCENT_YELLOW,
                  borderRadius: "7px",
                  border: "none",
                  padding: "0.7rem",
                  marginTop: "0.3rem",
                  boxShadow: "0 1px 4px #0003",
                }}
              />
              {docs[field.name] && (
                <span style={{ color: ACCENT_GREEN, fontSize: "0.95rem" }}>
                  Selected: {docs[field.name].name}
                </span>
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: ACCENT_GREEN,
              color: "#fff",
              padding: "0.85rem",
              border: "none",
              borderRadius: "7px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              boxShadow: "0 2px 8px #43a04788",
              marginTop: "0.3rem",
              transition: "background 0.2s",
            }}
          >
            {loading ? "Uploading..." : "Upload & Continue"}
          </button>
          {uploadError && (
            <div style={{ color: ACCENT_YELLOW, marginTop: ".7rem", textAlign: "center" }}>
              {uploadError}
            </div>
          )}
        </form>
        <div style={{ textAlign: "center", color: ACCENT_YELLOW, fontSize: ".95rem", marginTop: "1.2rem" }}>
          <span style={{ fontWeight: "bold" }}>Step 5:</span> Upload all required documents before continuing.
        </div>
      </div>
    );
  }

  // Fallback (should not happen)
  return null;
}