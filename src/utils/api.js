// utils/api.js
// Utility functions for making API calls (GET, POST, PUT, DELETE)
// Uses fetch API; you can swap for axios if preferred.

const BASE_URL = "https://your-api-base-url.com"; // Replace with your actual backend URL

// Helper to build request options
function getRequestOptions(method, data, token) {
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const options = { method, headers };
  if (data) {
    options.body = JSON.stringify(data);
  }
  return options;
}

// Generic GET request
export async function get(endpoint, token) {
  const res = await fetch(`${BASE_URL}${endpoint}`, getRequestOptions("GET", null, token));
  if (!res.ok) throw new Error(await res.text());
  return await res.json();
}

// Generic POST request
export async function post(endpoint, data, token) {
  const res = await fetch(`${BASE_URL}${endpoint}`, getRequestOptions("POST", data, token));
  if (!res.ok) throw new Error(await res.text());
  return await res.json();
}

// Generic PUT request
export async function put(endpoint, data, token) {
  const res = await fetch(`${BASE_URL}${endpoint}`, getRequestOptions("PUT", data, token));
  if (!res.ok) throw new Error(await res.text());
  return await res.json();
}

// Generic DELETE request
export async function del(endpoint, token) {
  const res = await fetch(`${BASE_URL}${endpoint}`, getRequestOptions("DELETE", null, token));
  if (!res.ok) throw new Error(await res.text());
  return await res.json();
}

// Example: Specialized API call for login
export async function login(email, password) {
  return await post("/auth/login", { email, password });
}

// Example: Specialized API call for signup
export async function signup({ name, email, password, role }) {
  return await post("/auth/signup", { name, email, password, role });
}

// You can add more specialized API calls below as needed, e.g.:
// export async function bookRide(data, token) {
//   return await post("/rides/book", data, token);
// }