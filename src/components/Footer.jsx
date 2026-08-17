import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../assets/logo.jpg"; // Import the logo image

const FOOTER_BG =
  "bg-gradient-to-r from-blue-900 via-gray-800 to-blue-700";
const FOOTER_TEXT = "text-gray-100";
const ACCENT_BLUE = "text-yellow-400"; // Accent for company name

export default function Footer() {
  return (
    <footer className={`${FOOTER_BG} border-t border-blue-900/40 mt-8 py-6 ${FOOTER_TEXT}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Section: Company Info & Logo */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between mb-6 gap-6">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="BikeRide Logo" className="h-10 w-10 rounded" />
            <span className={`font-bold text-xl ${ACCENT_BLUE}`}>BikeRide</span>
          </div>
          <div className="text-sm text-gray-300">
            <span>&copy; {new Date().getFullYear()} BikeRide Pvt. Ltd. All rights reserved.</span>
          </div>
        </div>

        {/* Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-6">
          <div>
            <h3 className="font-semibold mb-2 text-yellow-300">Services</h3>
            <ul className="space-y-1">
              <li><Link to="/ride-booking" className="hover:text-yellow-400">Book a Ride</Link></li>
              <li><Link to="/dashboard" className="hover:text-yellow-400">Become a Driver</Link></li>
              <li><Link to="/wallet" className="hover:text-yellow-400">Wallet</Link></li>
              <li><Link to="/app-download" className="hover:text-yellow-400">Download App</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-yellow-300">Support</h3>
            <ul className="space-y-1">
              <li><Link to="/help" className="hover:text-yellow-400">Help Center</Link></li>
              <li><Link to="/faqs" className="hover:text-yellow-400">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-400">Contact Us</Link></li>
              <li><Link to="/ride-safety" className="hover:text-yellow-400">Ride Safety</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-yellow-300">Company</h3>
            <ul className="space-y-1">
              <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-yellow-400">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-yellow-400">Blog</Link></li>
              <li><Link to="/press" className="hover:text-yellow-400">Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-yellow-300">Legal & Policies</h3>
            <ul className="space-y-1">
              <li><Link to="/terms" className="hover:text-yellow-400">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-yellow-400">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-yellow-400">Cookie Policy</Link></li>
              <li><Link to="/community" className="hover:text-yellow-400">Community Guidelines</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Social & App Download */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-blue-400">
              <svg className="w-6 h-6" fill="currentColor">
                <use xlinkHref="#icon-facebook" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-blue-400">
              <svg className="w-6 h-6" fill="currentColor">
                <use xlinkHref="#icon-twitter" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-400">
              <svg className="w-6 h-6" fill="currentColor">
                <use xlinkHref="#icon-instagram" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-400">
              <svg className="w-6 h-6" fill="currentColor">
                <use xlinkHref="#icon-linkedin" />
              </svg>
            </a>
          </div>
          <div className="flex gap-4">
            <a href="/app-download" className="flex items-center gap-2 px-3 py-1 bg-yellow-400 text-gray-900 rounded hover:bg-yellow-500">
              <svg className="w-5 h-5" fill="currentColor">
                <use xlinkHref="#icon-googleplay" />
              </svg>
              <span>Google Play</span>
            </a>
            <a href="/app-download" className="flex items-center gap-2 px-3 py-1 bg-blue-900 text-yellow-400 rounded hover:bg-blue-800">
              <svg className="w-5 h-5" fill="currentColor">
                <use xlinkHref="#icon-apple" />
              </svg>
              <span>App Store</span>
            </a>
          </div>
        </div>

        {/* SVG Sprite for Icons (Place this in your index.html or a separate SVG file) */}
        {/* 
          <svg style={{ display: 'none' }}>
            <symbol id="icon-facebook" ... />
            <symbol id="icon-twitter" ... />
            <symbol id="icon-instagram" ... />
            <symbol id="icon-linkedin" ... />
            <symbol id="icon-googleplay" ... />
            <symbol id="icon-apple" ... />
          </svg>
        */}
      </div>
    </footer>
  );
}