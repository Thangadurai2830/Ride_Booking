import React, { useState } from "react";

// FAQ list with more content to cover common issues
const faqList = [
  {
    question: "How do I book a ride?",
    answer: "Go to the Ride Booking page, enter your pickup and drop locations, select your vehicle type and preferences, then confirm your booking. You’ll receive instant confirmation and driver details.",
  },
  {
    question: "How do I contact support?",
    answer: "You can reach our support team via the contact form below, live chat on our app, or email us at support@example.com. We’re available 24/7.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept payments via Razorpay, including debit/credit cards, UPI, net banking, and cash at end of ride. Wallet and promo codes are also supported.",
  },
  {
    question: "How do I become a driver?",
    answer: "Sign up as a driver, complete your profile, upload required documents, and wait for approval. Our team will verify your documents and notify you via SMS/email.",
  },
  {
    question: "How can I view my ride history?",
    answer: "Go to the Ride History page from your dashboard to see all your completed, upcoming, and cancelled rides. Download invoices from there too.",
  },
  {
    question: "Can I change or cancel a booking?",
    answer: "Yes. Go to ‘Upcoming Rides’ in your dashboard and choose to modify or cancel your booking up to 10 minutes before pickup.",
  },
  {
    question: "What do I do if I lost an item in the vehicle?",
    answer: "Contact support with your ride ID and details. We’ll coordinate with the driver and assist you in recovering your item.",
  },
  {
    question: "How is my safety ensured?",
    answer: "All drivers are background-verified. Vehicles are GPS tracked, and our app includes an emergency SOS button. You can share your ride live with trusted contacts.",
  },
  {
    question: "Are there any referral or loyalty rewards?",
    answer: "Yes! Refer friends to get bonus rides, and earn loyalty points for every trip. Redeem points for discounts and offers.",
  },
  {
    question: "How do I update my profile or change my password?",
    answer: "Go to your account settings. There you can edit personal details, change your password, and update payment info.",
  },
];

// Tips and useful info section
const tips = [
  "Always check your driver details before boarding.",
  "Share your ride with family/friends for extra safety.",
  "Use promo codes for best discounts.",
  "For urgent issues, use the SOS button in the app.",
  "Update your app regularly for new features.",
  "If you have special needs, mention it in the booking notes.",
];

// Support options for a more attractive, complete UX
const supportOptions = [
  {
    title: "Live Chat",
    desc: "Get instant help from our team via live chat in the app/website."
  },
  {
    title: "Call Support",
    desc: "Call us directly at +91-9876543210 for urgent ride and payment issues."
  },
  {
    title: "Email Support",
    desc: "Write to support@example.com for general queries and feedback."
  },
  {
    title: "Help Center",
    desc: "Browse articles and guides for step-by-step solutions."
  },
];

export default function Help() {
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState(false);

  const handleExpand = (idx) => {
    setExpanded(idx === expanded ? null : idx);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
    // In real usage, send form data to backend here
  };

  return (
    <div
      className="help-page"
      style={{
        maxWidth: 840,
        margin: "2rem auto",
        padding: "1rem",
        background: "linear-gradient(126deg, #1976d2 0%, #1a237e 60%, #1565c0 100%)",
        borderRadius: "24px",
        boxShadow: "0 2px 28px #1a237e44",
        color: "#fff",
      }}
    >
      <h2 style={{
        fontWeight: "bold",
        fontSize: "2rem",
        marginBottom: "2.1rem",
        textAlign: "center",
        letterSpacing: "0.5px",
        color: "#ffd600"
      }}>
        Help & Support
      </h2>

      {/* Support options */}
      <section style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1.2rem",
        justifyContent: "center",
        marginBottom: "2.3rem"
      }}>
        {supportOptions.map((opt, idx) => (
          <div key={idx} style={{
            background: "rgba(255,255,255,0.07)",
            borderRadius: "12px",
            padding: "1.1rem 1.4rem",
            minWidth: "180px",
            maxWidth: "240px",
            color: "#ffd600",
            boxShadow: "0 2px 8px #1565c044"
          }}>
            <div style={{ fontWeight: "bold", fontSize: "1.15rem", marginBottom: ".4rem" }}>{opt.title}</div>
            <div style={{ fontSize: "0.98rem", color: "#fff" }}>{opt.desc}</div>
          </div>
        ))}
      </section>

      {/* FAQ Section */}
      <section style={{
        marginBottom: "2rem",
        background: "rgba(255,255,255,0.13)",
        borderRadius: "16px",
        padding: "1.2rem 1.3rem 0.7rem 1.3rem"
      }}>
        <h3 style={{
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#ffd600",
          marginBottom: "1.1rem"
        }}>
          Frequently Asked Questions
        </h3>
        <div>
          {faqList.map((faq, idx) => (
            <div key={idx} style={{ marginBottom: "1rem", borderBottom: "1px solid #ffd60030" }}>
              <button
                onClick={() => handleExpand(idx)}
                style={{
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  fontWeight: "bold",
                  fontSize: "1.08rem",
                  cursor: "pointer",
                  width: "100%",
                  padding: "0.5rem 0",
                  color: "#ffd600"
                }}
                aria-expanded={expanded === idx}
                aria-controls={`faq-answer-${idx}`}
              >
                {expanded === idx ? "− " : "+ "} {faq.question}
              </button>
              {expanded === idx && (
                <div id={`faq-answer-${idx}`} style={{
                  padding: "0.5rem 0 1rem 1.2rem",
                  color: "#fff",
                  background: "rgba(25,118,210,0.09)",
                  borderRadius: "0 0 8px 8px",
                  fontSize: "1.01rem"
                }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tips and useful info */}
      <section style={{
        marginBottom: "2.2rem",
        background: "rgba(255,255,255,0.09)",
        borderRadius: "14px",
        padding: "1.2rem 1.3rem",
      }}>
        <h3 style={{
          fontWeight: "bold",
          fontSize: "1.13rem",
          color: "#ffd600",
          marginBottom: ".7rem"
        }}>
          Tips for a Smooth Ride Experience
        </h3>
        <ul style={{ paddingLeft: "1.2rem", color: "#fff", fontSize: "1.03rem" }}>
          {tips.map((tip, idx) => (
            <li key={idx} style={{ marginBottom: ".5rem" }}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Contact Form */}
      <section style={{
        background: "rgba(255,255,255,0.13)",
        borderRadius: "16px",
        padding: "1.5rem 1.4rem",
      }}>
        <h3 style={{
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#ffd600",
          marginBottom: "1.1rem"
        }}>
          Contact Support
        </h3>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem",
            maxWidth: 430,
            margin: "0 auto"
          }}
        >
          <div>
            <label htmlFor="name" style={{ color: "#ffd600", fontWeight: "bold" }}>Name:</label><br />
            <input
              type="text"
              name="name"
              id="name"
              value={form.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "6px",
                border: "none",
                background: "#fff",
                color: "#182d66",
                fontWeight: "bold",
                fontSize: "1.03rem",
              }}
            />
          </div>
          <div>
            <label htmlFor="email" style={{ color: "#ffd600", fontWeight: "bold" }}>Email:</label><br />
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "6px",
                border: "none",
                background: "#fff",
                color: "#182d66",
                fontWeight: "bold",
                fontSize: "1.03rem",
              }}
            />
          </div>
          <div>
            <label htmlFor="message" style={{ color: "#ffd600", fontWeight: "bold" }}>Message:</label><br />
            <textarea
              name="message"
              id="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "6px",
                border: "none",
                background: "#fff",
                color: "#182d66",
                fontWeight: "bold",
                fontSize: "1.03rem",
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#ffd600",
              color: "#182d66",
              padding: "0.85rem",
              border: "none",
              borderRadius: "7px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1.09rem",
              marginTop: "0.7rem",
              boxShadow: "0 2px 8px #ffd60044"
            }}
          >
            Send Message
          </button>
          {success && <div style={{ color: "#43a047", marginTop: "0.5rem" }}>Your message was sent! We'll get back to you soon.</div>}
        </form>
        <div style={{ marginTop: "1.2rem", color: "#ffd600", fontWeight: "bold", textAlign: "center" }}>
          Or email us directly at <a href="mailto:support@example.com" style={{ color: "#fff", textDecoration: "underline" }}>support@example.com</a>
        </div>
      </section>
    </div>
  );
}