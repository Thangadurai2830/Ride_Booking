import React, { createContext, useContext, useState, useEffect } from "react";

// Create the LanguageContext
export const LanguageContext = createContext();

/**
 * useLanguage
 * Custom hook for accessing language context easily.
 */
export function useLanguage() {
  return useContext(LanguageContext);
}

/**
 * LanguageProvider
 * Wrap your app with this provider to share and control current language.
 *
 * Provides:
 *   language: string (e.g., "en", "ta", "hi")
 *   setLanguage: (lang) => void
 *   supportedLanguages: array of { code, label }
 */
const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "ta", label: "Tamil" },
  // Add more languages as needed
];

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  // Load initial language from localStorage or browser preference
  useEffect(() => {
    const storedLang = localStorage.getItem("app_language");
    if (storedLang && SUPPORTED_LANGUAGES.some(l => l.code === storedLang)) {
      setLanguage(storedLang);
    } else {
      // Optionally detect browser language
      const browserLang = navigator.language?.slice(0, 2);
      if (SUPPORTED_LANGUAGES.some(l => l.code === browserLang)) {
        setLanguage(browserLang);
      }
    }
  }, []);

  // Store language changes in localStorage
  useEffect(() => {
    localStorage.setItem("app_language", language);
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}