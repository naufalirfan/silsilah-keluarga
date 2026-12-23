"use client";

export function HeroMihrabArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 520"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    >
      <defs>
        <radialGradient id="mihrab-lantern-halo" cx="50%" cy="34%" r="50%">
          <stop
            offset="0%"
            stopOpacity="0.52"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 82%, var(--color-primary))",
            }}
          />
          <stop
            offset="28%"
            stopOpacity="0.22"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 90%, var(--color-primary))",
            }}
          />
          <stop
            offset="68%"
            stopOpacity="0.06"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-primary) 82%, var(--color-gold-bright))",
            }}
          />
          <stop
            offset="100%"
            stopOpacity="0"
            style={{ stopColor: "var(--color-well)" }}
          />
        </radialGradient>
        <linearGradient id="mihrab-gold-stroke" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop
            offset="0%"
            stopOpacity="0.65"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 82%, var(--color-primary))",
            }}
          />
          <stop
            offset="55%"
            stopOpacity="0.35"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 58%, var(--color-primary))",
            }}
          />
          <stop
            offset="100%"
            stopOpacity="0.08"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-primary) 85%, var(--color-gold-bright))",
            }}
          />
        </linearGradient>
        <linearGradient id="lantern-ray-grad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop
            offset="0%"
            stopOpacity="0.18"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 74%, var(--color-primary))",
            }}
          />
          <stop
            offset="100%"
            stopOpacity="0"
            style={{
              stopColor:
                "color-mix(in srgb, var(--color-gold-bright) 74%, var(--color-primary))",
            }}
          />
        </linearGradient>
        <linearGradient id="left-legibility-scrim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop
            offset="0%"
            stopOpacity="0.88"
            style={{ stopColor: "var(--color-well)" }}
          />
          <stop
            offset="52%"
            stopOpacity="0.52"
            style={{ stopColor: "var(--color-well)" }}
          />
          <stop
            offset="100%"
            stopOpacity="0.1"
            style={{ stopColor: "var(--color-well)" }}
          />
        </linearGradient>
      </defs>
      <polygon points="605,132 390,520 800,520" fill="url(#lantern-ray-grad)" />
      <polygon points="605,132 475,520 735,520" fill="url(#lantern-ray-grad)" />
      <g transform="translate(605, 0)">
        <circle cx="0" cy="210" r="235" fill="url(#mihrab-lantern-halo)" />
        <path
          d="M -185 520 L -185 245 C -185 162 -118 118 -56 76 C -26 56 -10 38 0 22 C 10 38 26 56 56 76 C 118 118 185 162 185 245 L 185 520"
          fillOpacity="0.32"
          stroke="url(#mihrab-gold-stroke)"
          strokeWidth="1.8"
          style={{
            fill: "color-mix(in srgb, var(--color-well) 86%, var(--color-primary))",
          }}
        />
        <path
          d="M -154 520 L -154 252 C -154 180 -96 140 -46 102 C -21 83 -8 67 0 54 C 8 67 21 83 46 102 C 96 140 154 180 154 252 L 154 520"
          fill="none"
          stroke="url(#mihrab-gold-stroke)"
          strokeWidth="1.2"
          strokeDasharray="6 4"
        />
        <path
          d="M -116 520 L -116 266 C -116 206 -72 170 -34 140 C -15 125 -5 112 0 102 C 5 112 15 125 34 140 C 72 170 116 206 116 266 L 116 520"
          fillOpacity="0.36"
          stroke="url(#mihrab-gold-stroke)"
          strokeWidth="1.1"
          style={{
            fill: "color-mix(in srgb, var(--color-well) 86%, var(--color-primary))",
          }}
        />
        <g transform="translate(0, 218)" opacity="0.46">
          <rect
            x="-54"
            y="-54"
            width="108"
            height="108"
            fill="none"
            strokeWidth="1.2"
            style={{
              stroke:
                "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
            }}
          />
          <rect
            x="-54"
            y="-54"
            width="108"
            height="108"
            transform="rotate(45)"
            fill="none"
            strokeWidth="1.2"
            style={{
              stroke:
                "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
            }}
          />
          <circle
            cx="0"
            cy="0"
            r="62"
            fill="none"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            strokeDasharray="3 4"
            style={{
              stroke:
                "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
            }}
          />
          <circle
            cx="0"
            cy="0"
            r="28"
            fill="none"
            strokeOpacity="0.7"
            strokeWidth="1"
            style={{
              stroke:
                "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
            }}
          />
        </g>
        <line
          x1="0"
          y1="54"
          x2="0"
          y2="132"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          style={{
            stroke:
              "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
          }}
        />
        <polygon
          points="0,132 -14,150 0,174 14,150"
          fillOpacity="0.28"
          strokeOpacity="0.8"
          strokeWidth="1.1"
          style={{
            fill: "color-mix(in srgb, var(--color-gold-bright) 72%, var(--color-primary))",
            stroke:
              "color-mix(in srgb, var(--color-gold-bright) 82%, var(--color-primary))",
          }}
        />
        <circle
          cx="0"
          cy="152"
          r="4.5"
          fillOpacity="0.9"
          style={{
            fill: "color-mix(in srgb, var(--color-gold-bright) 82%, var(--color-primary))",
          }}
        />
      </g>
      <rect width="800" height="520" fill="url(#left-legibility-scrim)" />
    </svg>
  );
}

export function KhazanahBookArt() {
  return (
    <svg viewBox="0 0 480 220" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <radialGradient id="khazanahGlow" cx="50%" cy="46%" r="58%">
          <stop
            offset="0%"
            stopOpacity="0.95"
            style={{ stopColor: "var(--color-surface-container-highest)" }}
          />
          <stop
            offset="65%"
            stopOpacity="0.95"
            style={{ stopColor: "var(--color-surface-dim)" }}
          />
          <stop
            offset="100%"
            stopOpacity="1"
            style={{ stopColor: "var(--color-well)" }}
          />
        </radialGradient>
        <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "var(--color-accent-glow)" }} />
          <stop offset="50%" style={{ stopColor: "var(--color-primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-accent-muted)" }} />
        </linearGradient>
      </defs>
      <rect width="480" height="220" fill="url(#khazanahGlow)" />
      <g
        opacity="0.16"
        fill="none"
        strokeWidth="0.9"
        style={{ stroke: "var(--color-gold-bright)" }}
      >
        <circle cx="240" cy="102" r="76" strokeDasharray="4 4" />
        <circle cx="240" cy="102" r="58" />
        <polygon points="240,26 294,48 316,102 294,156 240,178 186,156 164,102 186,48" />
        <polygon points="240,38 285,57 304,102 285,147 240,166 195,147 176,102 195,57" />
      </g>
      <g stroke="url(#goldLeaf)" fill="none" strokeWidth="1.1" opacity="0.5">
        <path d="M18 42 L18 18 L42 18" />
        <path d="M462 42 L462 18 L438 18" />
        <path d="M18 178 L18 202 L42 202" />
        <path d="M462 178 L462 202 L438 202" />
      </g>
      <g transform="translate(240, 100)">
        <path
          d="M-64 -24 C-38 -32 -14 -28 0 -16 C14 -28 38 -32 64 -24 L64 34 C38 26 14 30 0 42 C-14 30 -38 26 -64 34 Z"
          stroke="url(#goldLeaf)"
          strokeWidth="1.8"
          style={{ fill: "var(--color-surface-container-low)" }}
        />
        <path d="M0 -16 L0 42" stroke="url(#goldLeaf)" strokeWidth="1.6" />
        <g
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.72"
          style={{ stroke: "var(--color-gold-soft)" }}
        >
          <line x1="-50" y1="-10" x2="-14" y2="-4" />
          <line x1="-50" y1="0" x2="-14" y2="6" />
          <line x1="-50" y1="10" x2="-18" y2="15" />
          <line x1="-50" y1="20" x2="-24" y2="24" />
          <line x1="14" y1="-4" x2="50" y2="-10" />
          <line x1="14" y1="6" x2="50" y2="0" />
          <line x1="18" y1="15" x2="50" y2="10" />
          <line x1="24" y1="24" x2="50" y2="20" />
        </g>
        <polygon points="0,-46 7,-36 0,-26 -7,-36" fill="url(#goldLeaf)" opacity="0.92" />
      </g>
    </svg>
  );
}

export function PasareanMiniMapArt() {
  return (
    <svg
      viewBox="0 0 220 100"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pasarean-map-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--color-well-elevated)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-surface-variant)" }} />
        </linearGradient>
      </defs>
      <rect width="220" height="100" fill="url(#pasarean-map-bg)" />
      <path
        d="M0 24 H220 M0 52 H220 M0 78 H220 M38 0 V100 M92 0 V100 M148 0 V100 M192 0 V100"
        strokeOpacity="0.45"
        strokeWidth="1"
        style={{ stroke: "var(--color-outline-variant)" }}
      />
      <path
        d="M-10 82 C42 74, 72 52, 118 46 C158 41, 185 26, 230 18"
        fill="none"
        strokeOpacity="0.65"
        strokeWidth="3"
        style={{ stroke: "var(--color-primary)" }}
      />
      <path
        d="M64 0 L92 48 L118 46 L142 100"
        fill="none"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        strokeDasharray="3 3"
        style={{ stroke: "var(--color-arsip)" }}
      />
      <rect
        x="96"
        y="30"
        width="36"
        height="24"
        rx="4"
        strokeWidth="1.2"
        style={{
          fill: "var(--color-surface-container-high)",
          stroke: "var(--color-gold-bright)",
        }}
      />
      <circle
        cx="114"
        cy="42"
        r="11"
        fillOpacity="0.22"
        style={{ fill: "var(--color-gold-bright)" }}
      />
      <circle
        cx="114"
        cy="42"
        r="4.5"
        style={{ fill: "var(--color-gold-bright)" }}
      />
    </svg>
  );
}
