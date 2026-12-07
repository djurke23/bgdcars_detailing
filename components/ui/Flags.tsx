export function FlagSR({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true" focusable="false">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="13.33" fill="#0C4076" />
      <rect width="30" height="6.67" fill="#C6363C" />
    </svg>
  );
}

export function FlagEN({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true" focusable="false">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <polygon points="0,0 4.47,0 30,12.76 30,15" fill="#C8102E" />
      <polygon points="30,15 34.47,15 60,27.76 60,30" fill="#C8102E" />
      <polygon points="0,30 4.47,30 30,17.24 30,15" fill="#C8102E" />
      <polygon points="60,0 55.53,0 30,12.76 30,15" fill="#C8102E" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
