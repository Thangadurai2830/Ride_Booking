import React from "react";
import { Link } from "react-router-dom";

export default function HelpCenter() {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded shadow p-6 my-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Help Center</h2>
      <p className="mb-6 text-gray-700">
        Find answers to your questions, get support, and access our resources for a smooth ride experience.
      </p>

      {/* FAQ Section */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-2">Frequently Asked Questions</h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-800">
          <li>
            <Link to="/faqs" className="hover:text-blue-600 underline">
              How do I book a ride?
            </Link>
          </li>
          <li>
            <Link to="/faqs" className="hover:text-blue-600 underline">
              How do I become a driver?
            </Link>
          </li>
          <li>
            <Link to="/faqs" className="hover:text-blue-600 underline">
              What payment methods are available?
            </Link>
          </li>
          <li>
            <Link to="/faqs" className="hover:text-blue-600 underline">
              How do I contact support?
            </Link>
          </li>
        </ul>
      </section>

      {/* Quick Links */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
        <div className="flex flex-wrap gap-4">
          <Link to="/contact" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Contact Support
          </Link>
          <Link to="/ride-safety" className="px-4 py-2 bg-gray-100 text-blue-600 rounded border border-blue-600 hover:bg-blue-50">
            Ride Safety
          </Link>
          <Link to="/wallet" className="px-4 py-2 bg-gray-100 text-blue-600 rounded border border-blue-600 hover:bg-blue-50">
            Wallet & Payments
          </Link>
          <Link to="/community" className="px-4 py-2 bg-gray-100 text-blue-600 rounded border border-blue-600 hover:bg-blue-50">
            Community Guidelines
          </Link>
        </div>
      </section>

      {/* Contact Info */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-2">Contact Information</h3>
        <div className="space-y-2">
          <div>
            <span className="font-medium">Email:</span>{" "}
            <a href="mailto:support@rideshare.com" className="text-blue-600 hover:underline">
              support@rideshare.com
            </a>
          </div>
          <div>
            <span className="font-medium">Phone:</span>{" "}
            <a href="tel:+911234567890" className="text-blue-600 hover:underline">
              +91 12345 67890
            </a>
          </div>
          <div>
            <span className="font-medium">Live Chat:</span>{" "}
            <Link to="/contact" className="text-blue-600 hover:underline">
              Start Chat
            </Link>
          </div>
        </div>
      </section>

      {/* Feedback */}
      <section>
        <h3 className="text-lg font-semibold mb-2">Feedback</h3>
        <p className="mb-2 text-gray-700">
          We value your feedback to improve our service. Please let us know your experience!
        </p>
        <Link to="/feedback" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Submit Feedback
        </Link>
      </section>
    </div>
  );
}