// Hand-drawn SVG ice cream cone used as the hero visual. Self-contained —
// no image assets, crisp at any size.

export function ConeIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 340"
      className={className}
      role="img"
      aria-label="An ice cream cone with three scoops"
    >
      {/* soft backdrop */}
      <circle cx="120" cy="140" r="118" fill="#f6e6d3" opacity="0.55" />

      {/* bottom scoop — mint */}
      <circle cx="86" cy="150" r="54" fill="#3aa88f" />
      <circle cx="86" cy="150" r="54" fill="url(#scoopShade)" opacity="0.18" />

      {/* middle scoop — berry */}
      <circle cx="158" cy="122" r="58" fill="#e5567c" />
      <circle cx="158" cy="122" r="58" fill="url(#scoopShade)" opacity="0.18" />

      {/* top scoop — butter */}
      <circle cx="120" cy="66" r="50" fill="#f2b93d" />
      <circle cx="120" cy="66" r="50" fill="url(#scoopShade)" opacity="0.18" />

      {/* scoop texture dots */}
      <circle cx="76" cy="138" r="5" fill="#ffffff" opacity="0.35" />
      <circle cx="100" cy="162" r="4" fill="#ffffff" opacity="0.35" />
      <circle cx="146" cy="108" r="5" fill="#ffffff" opacity="0.35" />
      <circle cx="172" cy="140" r="4" fill="#ffffff" opacity="0.35" />
      <circle cx="110" cy="52" r="5" fill="#ffffff" opacity="0.35" />
      <circle cx="134" cy="78" r="4" fill="#ffffff" opacity="0.35" />

      {/* cherry */}
      <circle cx="120" cy="14" r="12" fill="#c93a63" />
      <path d="M120 4 Q124 -8 134 -10" stroke="#3aa88f" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* cone */}
      <path d="M64 196 L120 328 L176 196 Z" fill="#e0a45c" />
      <path d="M64 196 L120 328 L176 196 Z" fill="url(#coneShade)" opacity="0.25" />
      {/* waffle lines */}
      <path d="M78 216 L162 216 M86 240 L154 240 M94 264 L146 264 M102 288 L138 288"
        stroke="#b97f3e" strokeWidth="2.5" opacity="0.6" />
      <path d="M64 196 L104 258 M176 196 L136 258 M120 196 L120 328"
        stroke="#b97f3e" strokeWidth="2" opacity="0.4" />

      <defs>
        <radialGradient id="scoopShade" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#5c3a1e" />
        </radialGradient>
        <linearGradient id="coneShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#4a2c12" />
        </linearGradient>
      </defs>
    </svg>
  );
}