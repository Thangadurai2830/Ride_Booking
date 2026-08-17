import React from "react";

/**
 * SocialLogin component
 * Allows user to login with Google, Facebook, or Apple.
 * Props:
 *   onSocialLogin: function(provider) => void
 *   loading: boolean (optional)
 */
const SOCIALS = [
  {
    provider: "google",
    label: "Continue with Google",
    icon: (
      <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
        <path
          d="M21.35 11.1H12v2.8h5.35c-.23 1.25-1.37 3.67-5.35 3.67-3.22 0-5.85-2.67-5.85-5.87s2.63-5.87 5.85-5.87c1.83 0 3.05.78 3.75 1.45l2.56-2.5C16.48 3.54 14.45 2.5 12 2.5 6.75 2.5 2.5 6.75 2.5 12s4.25 9.5 9.5 9.5c5.44 0 9.02-3.8 9.02-9.17 0-.62-.07-1.23-.17-1.73z"
          fill="#4285F4"
        />
      </svg>
    ),
  },
  {
    provider: "facebook",
    label: "Continue with Facebook",
    icon: (
      <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
        <path
          d="M22.675 0h-21.35C.601 0 0 .601 0 1.326v21.348C0 23.399.601 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.462.099 2.797.143v3.24l-1.92.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.695h-3.12V24h6.116C23.399 24 24 23.399 24 22.674V1.326C24 .601 23.399 0 22.675 0"
          fill="#1877F3"
        />
      </svg>
    ),
  },
  {
    provider: "apple",
    label: "Continue with Apple",
    icon: (
      <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
        <path
          d="M16.365 1.43c0 1.14-.51 2.3-1.37 3.03-.6.53-1.59.93-2.44.78-.11-.97.33-2.01 1.21-2.75.61-.52 1.63-.9 2.41-.8zm4.2 16.13c-.36-.71-1.05-1.59-2.05-1.62-.97-.02-1.29.62-2.43.62-1.15 0-1.5-.6-2.43-.6-1-.01-1.75.88-2.12 1.59-.91 1.63-.23 4.03 1.16 4.06.96.02 1.23-.62 2.44-.62 1.22 0 1.46.62 2.44.6 1.41-.03 2.05-2.36 1.15-4.03zm-4.04-6.3c.23-1.68 1.46-2.64 2.91-2.64 1.41 0 2.9.97 2.9 2.61 0 1.07-.61 2.33-2.19 3.12-.98.46-1.88.81-2.93.81s-1.96-.37-2.93-.81c-1.58-.79-2.19-2.05-2.19-3.12 0-1.64 1.48-2.61 2.9-2.61 1.45 0 2.68.96 2.91 2.64z"
          fill="#000000"
        />
      </svg>
    ),
  },
];

export default function SocialLogin({ onSocialLogin, loading }) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-sm mx-auto">
      <h2 className="text-lg font-bold mb-2 text-blue-700">Login with Social Account</h2>
      {SOCIALS.map((social) => (
        <button
          key={social.provider}
          type="button"
          className={`flex items-center px-4 py-2 rounded border transition font-medium text-base
            ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : "bg-white hover:bg-blue-50 border-gray-200"
            }`}
          disabled={loading}
          onClick={() => !loading && onSocialLogin && onSocialLogin(social.provider)}
        >
          {social.icon}
          {social.label}
        </button>
      ))}
    </div>
  );
}