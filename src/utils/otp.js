// utils/otp.js
// OTP generation, sending, and verification utilities

// Generates a 6-digit OTP as a string
export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Simulates sending OTP to the user's phone or email
// In production, integrate with SMS/email provider (e.g., Twilio, SendGrid)
export async function sendOtp(destination, otp) {
  // destination: email or phone number
  // otp: the OTP code to send
  // Simulate sending (replace with real API call)
  console.log(`Sending OTP ${otp} to ${destination}`);
  // Simulate network delay
  return new Promise((resolve) => setTimeout(resolve, 800));
}

// Verifies if user input matches the generated OTP
export function verifyOtp(inputOtp, actualOtp) {
  return inputOtp === actualOtp;
}

// Example: OTP expiry checker (valid for duration in ms)
export function isOtpExpired(generatedTime, durationMs = 2 * 60 * 1000) {
  // generatedTime: Date.now() when OTP was generated
  // durationMs: OTP valid duration (default: 2 minutes)
  return Date.now() - generatedTime > durationMs;
}

// You can add more helpers as needed, e.g.,
// - Store OTP in backend for verification
// - Resend OTP logic