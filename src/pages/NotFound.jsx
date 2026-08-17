import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found-page" style={{ maxWidth: 500, margin: "4rem auto", textAlign: "center", padding: "2rem" }}>
      <h1 style={{ fontSize: "3rem", color: "#d32f2f" }}>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Sorry, the page you are looking for does not exist.<br />
        It might have been moved or deleted.
      </p>
      <Link to="/" style={{ textDecoration: "none" }}>
        <button
          style={{
            background: "#1976d2",
            color: "#fff",
            padding: "0.75rem 1.5rem",
            border: "none",
            borderRadius: "5px",
            fontSize: "1.1rem",
            cursor: "pointer",
            marginTop: "2rem"
          }}
        >
          Go to Home
        </button>
      </Link>
    </div>
  );
}