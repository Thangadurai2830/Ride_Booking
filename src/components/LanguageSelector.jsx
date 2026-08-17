import React, { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";

// Supported languages
const languages = [
  { code: "en", label: "English" },
  { code: "ta", label: "தமிழ்" },
  { code: "hi", label: "हिन्दी" },
];

export default function LanguageSelector() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="lang-select" className="sr-only">
        Select Language
      </label>
      <select
        id="lang-select"
        value={language}
        onChange={e => setLanguage(e.target.value)}
        className="border rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring focus:border-blue-500"
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}