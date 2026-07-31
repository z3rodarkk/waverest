export const techLogos: Record<string, React.ReactNode> = {
  React: (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <circle cx="20" cy="20" r="3.5" fill="#61DAFB" />
      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(60 20 20)" />
      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(120 20 20)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <circle cx="20" cy="20" r="18" fill="white" />
      <path d="M14 13h3v10l9-10h3L20 24l9 3h-3l-7-2.5V27h-5V13z" fill="black" />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <rect x="10" y="6" width="10" height="10" rx="5" fill="#F24E1E" />
      <rect x="20" y="6" width="10" height="10" rx="5" fill="#FF7262" />
      <rect x="10" y="16" width="10" height="10" rx="5" fill="#A259FF" />
      <rect x="10" y="26" width="10" height="10" rx="5" fill="#0ACF83" />
      <circle cx="25" cy="21" r="5" fill="#1ABCFE" />
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <path
        d="M20 10c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.285 1.955 1.113 2.857 2.027C22.077 17.3 23.82 19.1 27.5 19.1c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.285-1.955-1.113-2.857-2.027C25.423 11.8 23.68 10 20 10zm-7.5 9.1c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.285 1.955 1.113 2.857 2.027C14.577 26.4 16.32 28.2 20 28.2c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.285-1.955-1.113-2.857-2.027C17.923 20.9 16.18 19.1 12.5 19.1z"
        fill="#38BDF8"
      />
    </svg>
  ),
  Payload: (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <defs>
        <linearGradient id="payloadGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9B59F5" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="28" height="28" rx="6" fill="url(#payloadGrad)" />
      <path d="M14 12h8a5 5 0 010 10h-8V12z" fill="white" opacity="0.9" />
      <rect x="14" y="22" width="3.5" height="7" rx="1" fill="white" opacity="0.7" />
    </svg>
  ),
  Supabase: (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <defs>
        <linearGradient id="sbGrad" x1="20" y1="4" x2="20" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3ECF8E" />
          <stop offset="1" stopColor="#1A9E6A" />
        </linearGradient>
      </defs>
      <path
        d="M22.5 4.5L8 25h12v10.5l14.5-20.5H22.5V4.5z"
        fill="url(#sbGrad)"
      />
    </svg>
  ),
};
