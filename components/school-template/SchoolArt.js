// Illustrated school building, so the sample never needs photos of real children.
export default function SchoolArt({ className = "", title }) {
  return (
    <svg viewBox="0 0 320 200" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <rect width="320" height="200" fill="#E0F2FE" />
      <circle cx="270" cy="42" r="20" fill="#FCD34D" />
      <path d="M0 160 Q80 130 160 152 T320 146 V200 H0z" fill="#86EFAC" />
      <rect x="92" y="88" width="136" height="80" rx="4" fill="#FED7AA" />
      <path d="M84 92 L160 48 L236 92z" fill="#EA580C" />
      <rect x="146" y="118" width="28" height="50" rx="3" fill="#9A3412" />
      <rect x="104" y="104" width="26" height="22" rx="2" fill="#fff" stroke="#9A3412" strokeWidth="2" />
      <rect x="190" y="104" width="26" height="22" rx="2" fill="#fff" stroke="#9A3412" strokeWidth="2" />
      <rect x="104" y="136" width="26" height="18" rx="2" fill="#fff" stroke="#9A3412" strokeWidth="2" />
      <rect x="190" y="136" width="26" height="18" rx="2" fill="#fff" stroke="#9A3412" strokeWidth="2" />
      <circle cx="160" cy="76" r="9" fill="#fff" stroke="#9A3412" strokeWidth="2" />
      <path d="M160 70v6l4 2" stroke="#9A3412" strokeWidth="2" fill="none" />
      <path d="M160 48V24" stroke="#475569" strokeWidth="2" />
      <path d="M160 24h22l-5 6 5 6h-22z" fill="#F97316" />
      <circle cx="46" cy="132" r="22" fill="#22C55E" />
      <rect x="43" y="140" width="6" height="26" fill="#92400E" />
      <circle cx="282" cy="136" r="16" fill="#16A34A" />
      <rect x="279" y="142" width="5" height="22" fill="#92400E" />
      <path d="M30 40c6-6 14-6 20 0 6-6 14-6 20 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
