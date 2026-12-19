export function FlagSR({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true" focusable="false">
      {/* Srpska trobojka: crvena, plava, bela */}
      <rect width="30" height="6.67" y="0" fill="#C6363C" />
      <rect width="30" height="6.67" y="6.66" fill="#0C4076" />
      <rect width="30" height="6.67" y="13.33" fill="#fff" />
      {/* Stilizovani grb Srbije (kruna + štit sa krstom) da se jasno razlikuje na maloj veličini */}
      <g transform="translate(10.5, 10)">
        {/* Kruna */}
        <path d="M-2.2,-4.7 L-1.6,-6.2 L-0.7,-5.3 L0,-6.6 L0.7,-5.3 L1.6,-6.2 L2.2,-4.7 Z" fill="#EDB92E" />
        <rect x="-2.1" y="-4.8" width="4.2" height="0.9" rx="0.2" fill="#EDB92E" />
        {/* Štit */}
        <path d="M-3.2,-3.7 H3.2 V0.4 C3.2,2.8 1.5,4.2 0,4.9 C-1.5,4.2 -3.2,2.8 -3.2,0.4 Z" fill="#C6363C" stroke="#EDB92E" strokeWidth="0.6" />
        {/* Beli dvoglavi orao / krst stilizacija */}
        <path d="M0,-2.6 V3.2 M-2.1,0.1 H2.1" stroke="#fff" strokeWidth="1.05" strokeLinecap="square" />
        {/* Četiri ognjila (suptilne tačke) */}
        <rect x="-1.6" y="-1.6" width="0.7" height="0.9" fill="#fff" />
        <rect x="0.9" y="-1.6" width="0.7" height="0.9" fill="#fff" />
        <rect x="-1.6" y="1.0" width="0.7" height="0.9" fill="#fff" />
        <rect x="0.9" y="1.0" width="0.7" height="0.9" fill="#fff" />
      </g>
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
