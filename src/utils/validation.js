// utils/validation.js
// Input validation helpers for forms and user data

// Validate if string is a valid email address
export function isValidEmail(email) {
  // Simple regex for demonstration, use more robust pattern in production
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate password (min length, at least one number, one letter)
export function isValidPassword(password) {
  // Minimum 6 chars, at least one letter and one number
  return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
}

// Validate phone number (10 digits, starts with 6-9 for India)
export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

// Check if required fields in an object are filled
export function areFieldsFilled(obj, requiredFields = []) {
  return requiredFields.every((field) => obj[field] && obj[field].toString().trim().length > 0);
}

// Validate if two password fields match
export function doPasswordsMatch(password, confirmPassword) {
  return password === confirmPassword;
}

// Validate name (allow letters, spaces, min 2 chars)
export function isValidName(name) {
  return /^[A-Za-z\s]{2,}$/.test(name.trim());
}

// Validate address (minimum 5 chars)
export function isValidAddress(address) {
  return typeof address === "string" && address.trim().length >= 5;
}

// Example: Validate OTP (should be 6 digits)
export function isValidOtp(otp) {
  return /^\d{6}$/.test(otp);
}

// Example: Validate date (not in the past)
export function isValidDate(dateString) {
  const today = new Date();
  const inputDate = new Date(dateString);
  return inputDate >= today.setHours(0, 0, 0, 0);
}

// You can add more validation helpers as needed