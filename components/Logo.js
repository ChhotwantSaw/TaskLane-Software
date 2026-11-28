// Stellar Solution mark: a four-point star with a small companion spark on a brand-blue tile.
export default function Logo({ className = "h-9 w-9", title }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="stellar-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#stellar-logo-bg)" />
      <path
        d="M15 5.5C15.9 12.2 18.8 15.1 25.5 16C18.8 16.9 15.9 19.8 15 26.5C14.1 19.8 11.2 16.9 4.5 16C11.2 15.1 14.1 12.2 15 5.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M24 4.5C24.3 6.6 25.1 7.4 27.2 7.7C25.1 8 24.3 8.8 24 10.9C23.7 8.8 22.9 8 20.8 7.7C22.9 7.4 23.7 6.6 24 4.5Z"
        fill="#BFDBFE"
      />
    </svg>
  );
}
