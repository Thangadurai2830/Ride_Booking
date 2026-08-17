import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { LanguageContext } from "../contexts/LanguageContext";
import logoImg from "../assets/logo.jpg"; // Import logo

// Professional palette inspired by bikes: rich blue, charcoal, steel, accent yellow
const NAV_BG =
  "bg-gradient-to-r from-blue-900 via-gray-800 to-blue-700 backdrop-blur-md shadow border-b border-blue-900/40";
const LINK_BASE =
  "px-3 py-1 rounded transition duration-200 font-medium";
const LINK_HOVER =
  "hover:bg-yellow-400 hover:text-gray-900 hover:scale-105 hover:shadow-lg";
const GLASS_BTN =
  "bg-gray-800/70 border border-gray-700 shadow-sm text-gray-100";
const ACCENT_BTN =
  "border border-yellow-400 bg-yellow-400/90 text-gray-900 hover:bg-yellow-500 hover:text-black";
const PROFILE_BTN =
  "border border-blue-400 bg-blue-400/90 text-white hover:bg-blue-500";
const DRIVER_BTN =
  "border border-gray-500 bg-gray-700 text-yellow-400 hover:bg-gray-600 hover:text-yellow-300";

// Supported languages
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { language, setLanguage } = useContext(LanguageContext);

  const t = {
    home: { en: "Home", hi: "होम", ta: "முகப்பு" },
    bookRide: { en: "Book Ride", hi: "बाइक बुकिंग", ta: "பைக் பயணம்" },
    help: { en: "Help", hi: "सहायता", ta: "உதவி" },
    login: { en: "Login", hi: "लॉगिन", ta: "உள்நுழை" },
    signup: { en: "Signup", hi: "साइनअप", ta: "பதிவுசெய்" },
    logout: { en: "Logout", hi: "लॉगआउट", ta: "வெளியேறு" },
    profile: { en: "Profile", hi: "प्रोफाइल", ta: "சுயவிவரம்" },
    driver: { en: "Driver", hi: "ड्राइवर", ta: "ஓட்டுநர்" },
    chooseLang: { en: "Language", hi: "भाषा", ta: "மொழி" }
  };

  // Handler for driver registration navigation
  const handleDriverButtonClick = (e) => {
    e.preventDefault();
    navigate("/Dashboard");
  };

  return (
    <nav
      className={`w-full ${NAV_BG} flex items-center justify-between px-6 py-2`}
      style={{ minHeight: "60px" }}
    >
      {/* Logo & App Name */}
      <div className="flex items-center gap-2">
        <img
          src={logoImg}
          alt="BikeRide Logo"
          className="h-9 w-9"
        />
        <span className="font-bold text-xl text-yellow-400 tracking-wide drop-shadow-lg">
          BikeRide
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex gap-4 items-center">
        <Link
          to="/"
          className={`${LINK_BASE} ${GLASS_BTN} ${LINK_HOVER}`}
        >
          {t.home[language]}
        </Link>
        <Link
          to="/ride-booking"
          className={`${LINK_BASE} ${ACCENT_BTN} ${LINK_HOVER}`}
        >
          {t.bookRide[language]}
        </Link>
        <Link
          to="/help"
          className={`${LINK_BASE} ${GLASS_BTN} ${LINK_HOVER}`}
        >
          {t.help[language]}
        </Link>
        {/* Driver registration link: redirect to CommonRegister */}
        <button
          onClick={handleDriverButtonClick}
          className={`${LINK_BASE} ${DRIVER_BTN} ${LINK_HOVER}`}
          style={{ cursor: "pointer" }}
        >
          {t.driver[language]}
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 font-semibold">{t.chooseLang[language]}</span>
          <select
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className="bg-blue-900 text-yellow-400 border border-yellow-400 rounded px-2 py-1 focus:outline-none"
            style={{ minWidth: "90px" }}
            aria-label="Select language"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* Auth Buttons / User Info */}
        {!user ? (
          <>
            <Link
              to="/login"
              className={`${LINK_BASE} ${GLASS_BTN} ${LINK_HOVER}`}
            >
              {t.login[language]}
            </Link>
            <Link
              to="/signup"
              className={`${LINK_BASE} ${ACCENT_BTN} ${LINK_HOVER}`}
            >
              {t.signup[language]}
            </Link>
          </>
        ) : (
          <>
            <span className="font-medium text-yellow-400 px-2">
              {user.name}
            </span>
            <button
              onClick={logout}
              className={`${LINK_BASE} bg-red-500/90 text-white border border-red-700 shadow hover:bg-red-600`}
            >
              {t.logout[language]}
            </button>
            <Link
              to="/profile"
              className={`${LINK_BASE} ${PROFILE_BTN} ${LINK_HOVER}`}
            >
              {t.profile[language]}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}