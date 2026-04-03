export default function Logo({ size = 44, showText = true }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* fond cercle */}
        <circle cx="40" cy="40" r="38" fill="#1a5225" />

        {/* col de bouteille */}
        <rect x="32" y="10" width="16" height="10" rx="3" fill="#c8962a" />
        <rect x="30" y="18" width="20" height="4" rx="1" fill="#f9d56e" />

        {/* corps bouteille */}
        <path
          d="M26 22 Q22 30 22 42 Q22 62 40 65 Q58 62 58 42 Q58 30 54 22 Z"
          fill="#2d7a3a"
          stroke="#3d9e50"
          strokeWidth="1"
        />

        {/* liquide intérieur */}
        <path
          d="M28 36 Q25 44 25 50 Q25 62 40 64 Q55 62 55 50 Q55 44 52 36 Z"
          fill="#c8962a"
          opacity="0.85"
        />

        {/* reflet */}
        <path
          d="M30 30 Q29 36 29 42"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* motif africain — losanges */}
        <g fill="#f9d56e" opacity="0.9">
          <polygon points="40,24 43,28 40,32 37,28" />
          <polygon points="33,30 35.5,33.5 33,37 30.5,33.5" />
          <polygon points="47,30 49.5,33.5 47,37 44.5,33.5" />
        </g>

        {/* motif africain — tirets horizontaux */}
        <g stroke="#f9d56e" strokeWidth="1" opacity="0.5">
          <line x1="28" y1="44" x2="52" y2="44" />
          <line x1="27" y1="50" x2="53" y2="50" />
        </g>

        {/* feuille droite */}
        <path
          d="M54 28 Q64 22 66 14 Q58 18 54 28Z"
          fill="#3d9e50"
        />
        <line x1="54" y1="28" x2="63" y2="16" stroke="#2d7a3a" strokeWidth="0.8" />

        {/* feuille gauche */}
        <path
          d="M26 28 Q16 22 14 14 Q22 18 26 28Z"
          fill="#3d9e50"
        />
        <line x1="26" y1="28" x2="17" y2="16" stroke="#2d7a3a" strokeWidth="0.8" />

        {/* goutte en bas */}
        <ellipse cx="40" cy="68" rx="5" ry="3" fill="#c8962a" opacity="0.7" />
      </svg>

      {showText && (
        <div className="leading-none">
          <span className="block font-display font-black text-djolof-green text-xl tracking-tight">
            Djolof
          </span>
          <span className="block font-display font-bold text-djolof-gold text-sm tracking-widest uppercase">
            Jus
          </span>
        </div>
      )}
    </div>
  );
}