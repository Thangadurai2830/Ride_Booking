import { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";

/**
 * useLanguage - Custom hook for language logic.
 * Provides:
 *   language: string
 *   setLanguage: (lang) => void
 *   supportedLanguages: array of { code, label }
 */
export default function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}