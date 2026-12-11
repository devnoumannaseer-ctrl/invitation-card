import React, { useId } from "react";

interface DoorPanelProps {
  side: "left" | "right";
}

/**
 * Intricate Mughal double-door panel featuring cusped arches, floral arabesques,
 * geometric jali lattice, and antique gold molding over deep emerald green.
 */
export function MughalDoorPanel({ side }: DoorPanelProps) {
  const isLeft = side === "left";
  const gradId = `door-bg-${side}`;
  const goldGradId = `door-gold-${side}`;
  const patternId = `door-jali-${side}`;
  const floralId = `door-floral-${side}`;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A2E22] select-none">
      {/* Deep emerald velvet & carved wood base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isLeft
            ? "linear-gradient(90deg, #061D15 0%, #0A2E22 45%, #0F3E2E 92%, #072219 100%)"
            : "linear-gradient(270deg, #061D15 0%, #0A2E22 45%, #0F3E2E 92%, #072219 100%)",
        }}
      />

      {/* Full-height vector filigree & carved Mughal panels */}
      <svg
        viewBox="0 0 360 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D3A2B" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#08241A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#061912" stopOpacity="1" />
          </linearGradient>

          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9C7A1F" />
            <stop offset="30%" stopColor="#F3E5AB" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="80%" stopColor="#F7EAC0" />
            <stop offset="100%" stopColor="#9B7718" />
          </linearGradient>

          {/* Mughal Jali geometric star & floral lattice */}
          <pattern
            id={patternId}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z"
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <circle
              cx="24"
              cy="24"
              r="7"
              fill="none"
              stroke="#F3E5AB"
              strokeOpacity="0.2"
              strokeWidth="0.7"
            />
            <circle cx="24" cy="24" r="1.8" fill="#D4AF37" fillOpacity="0.35" />
            <circle cx="0" cy="0" r="3.5" fill="none" stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.7" />
            <circle cx="48" cy="0" r="3.5" fill="none" stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.7" />
            <circle cx="0" cy="48" r="3.5" fill="none" stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.7" />
            <circle cx="48" cy="48" r="3.5" fill="none" stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.7" />
          </pattern>

          {/* Delicate floral vine motif */}
          <pattern
            id={floralId}
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M36 8 C42 18, 52 20, 62 36 C52 52, 42 54, 36 64 C30 54, 20 52, 10 36 C20 20, 30 18, 36 8 Z"
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M36 18 C40 26, 46 28, 52 36 C46 44, 40 46, 36 54 C32 46, 26 44, 20 36 C26 28, 32 26, 36 18 Z"
              fill="#D4AF37"
              fillOpacity="0.06"
              stroke="#F3E5AB"
              strokeOpacity="0.24"
              strokeWidth="0.8"
            />
            <circle cx="36" cy="36" r="4" fill="#D4AF37" fillOpacity="0.25" />
            <circle cx="12" cy="12" r="2" fill="#D4AF37" fillOpacity="0.22" />
            <circle cx="60" cy="12" r="2" fill="#D4AF37" fillOpacity="0.22" />
            <circle cx="12" cy="60" r="2" fill="#D4AF37" fillOpacity="0.22" />
            <circle cx="60" cy="60" r="2" fill="#D4AF37" fillOpacity="0.22" />
          </pattern>
        </defs>

        {/* Subtle geometric lattice across entire door face */}
        <rect x="0" y="0" width="360" height="900" fill={`url(#${patternId})`} />

        {/* Outer double-line royal gold frame */}
        <rect
          x="10"
          y="12"
          width="340"
          height="876"
          rx="2"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.5"
          strokeOpacity="0.78"
        />
        <rect
          x="18"
          y="20"
          width="324"
          height="860"
          rx="2"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* Top Carved Mughal Floral Cartouche */}
        <g>
          <rect
            x="28"
            y="32"
            width="304"
            height="122"
            rx="4"
            fill={`url(#${gradId})`}
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.8"
          />
          <rect
            x="36"
            y="40"
            width="288"
            height="106"
            rx="2"
            fill={`url(#${floralId})`}
            stroke="#D4AF37"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          {/* Lotus floral crest inside top cartouche */}
          <path
            d="M180 54 C194 72, 224 78, 250 93 C224 108, 194 114, 180 132 C166 114, 136 108, 110 93 C136 78, 166 72, 180 54 Z"
            fill="#0A2E22"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.4"
          />
          <circle cx="180" cy="93" r="12" fill="none" stroke="#F3E5AB" strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="180" cy="93" r="4.5" fill="#D4AF37" fillOpacity="0.85" />
          {/* Side arabesque tendrils */}
          <path
            d="M46 93 Q75 62, 104 93 Q75 124, 46 93 Z M256 93 Q285 62, 314 93 Q285 124, 256 93 Z"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
        </g>

        {/* Central Grand Cusped Mughal Arch Panel */}
        <g>
          <rect
            x="28"
            y="172"
            width="304"
            height="556"
            rx="4"
            fill={`url(#${gradId})`}
            stroke={`url(#${goldGradId})`}
            strokeWidth="2"
          />
          <rect
            x="38"
            y="182"
            width="284"
            height="536"
            rx="2"
            fill={`url(#${floralId})`}
            stroke="#D4AF37"
            strokeOpacity="0.38"
            strokeWidth="1"
          />

          {/* Multi-cusped Mughal Mehrab Arch silhouette */}
          <path
            d="M 56 696
               L 56 322
               C 56 294, 72 282, 86 272
               C 90 250, 110 238, 128 232
               C 138 212, 160 202, 180 194
               C 200 202, 222 212, 232 232
               C 250 238, 270 250, 274 272
               C 288 282, 304 294, 304 322
               L 304 696 Z"
            fill="#072219"
            fillOpacity="0.82"
            stroke={`url(#${goldGradId})`}
            strokeWidth="2.2"
          />

          {/* Inner nested arch */}
          <path
            d="M 70 684
               L 70 330
               C 70 306, 86 294, 98 285
               C 104 266, 122 254, 138 248
               C 148 230, 166 220, 180 212
               C 194 220, 212 230, 222 248
               C 238 254, 256 266, 262 285
               C 274 294, 290 306, 290 330
               L 290 684 Z"
            fill={`url(#${patternId})`}
            stroke="#D4AF37"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          {/* Central Ornamental Mughal Floral Tree-of-Life Medallion inside Arch */}
          <g transform="translate(180, 452)">
            {/* Outer diamond frame */}
            <path
              d="M0 -140 L76 0 L0 140 L-76 0 Z"
              fill="#09291E"
              fillOpacity="0.72"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.4"
            />
            <path
              d="M0 -116 L58 0 L0 116 L-58 0 Z"
              fill="none"
              stroke="#F3E5AB"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            {/* Lotus petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-36"
                rx="8"
                ry="22"
                transform={`rotate(${deg})`}
                fill="#D4AF37"
                fillOpacity="0.14"
                stroke="#D4AF37"
                strokeOpacity="0.6"
                strokeWidth="0.9"
              />
            ))}
            {/* Vertical floral vine stems */}
            <path
              d="M0 -106 C14 -82, -14 -56, 0 -30 M0 106 C14 82, -14 56, 0 30"
              fill="none"
              stroke="#F3E5AB"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="-96" r="5" fill="#D4AF37" fillOpacity="0.7" />
            <circle cx="0" cy="96" r="5" fill="#D4AF37" fillOpacity="0.7" />
            <circle cx="0" cy="0" r="14" fill="#0A2E22" stroke="#F3E5AB" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="6" fill="#D4AF37" fillOpacity="0.85" />
          </g>

          {/* Corner floral spandrels above arch */}
          <circle cx="62" cy="212" r="14" fill="none" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="62" cy="212" r="4" fill="#D4AF37" fillOpacity="0.55" />
          <circle cx="298" cy="212" r="14" fill="none" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="298" cy="212" r="4" fill="#D4AF37" fillOpacity="0.55" />
        </g>

        {/* Bottom Carved Mughal Floral Cartouche */}
        <g>
          <rect
            x="28"
            y="746"
            width="304"
            height="122"
            rx="4"
            fill={`url(#${gradId})`}
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.8"
          />
          <rect
            x="36"
            y="754"
            width="288"
            height="106"
            rx="2"
            fill={`url(#${floralId})`}
            stroke="#D4AF37"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          <path
            d="M180 768 C194 786, 224 792, 250 807 C224 822, 194 828, 180 846 C166 828, 136 822, 110 807 C136 792, 166 786, 180 768 Z"
            fill="#0A2E22"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.4"
          />
          <circle cx="180" cy="807" r="12" fill="none" stroke="#F3E5AB" strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="180" cy="807" r="4.5" fill="#D4AF37" fillOpacity="0.85" />
          <path
            d="M46 807 Q75 776, 104 807 Q75 838, 46 807 Z M256 807 Q285 776, 314 807 Q285 838, 256 807 Z"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
        </g>

        {/* Gold Trim Strip along the center meeting edge */}
        <rect
          x={isLeft ? 352 : 0}
          y="0"
          width="8"
          height="900"
          fill={`url(#${goldGradId})`}
          fillOpacity="0.88"
        />

        {/* Brass/Gold Studs along inner frame */}
        {[80, 260, 450, 640, 820].map((yPos) => (
          <circle
            key={yPos}
            cx={isLeft ? 344 : 16}
            cy={yPos}
            r="3.2"
            fill="#F3E5AB"
            stroke="#8A6914"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      {/* Ornate Gold Door Pull / Ring (Kundi) near center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? "right-4 sm:right-6" : "left-4 sm:left-6"
        }`}
      >
        <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full border-2 border-[#D4AF37]/80 bg-gradient-to-br from-[#F3E5AB]/30 via-[#D4AF37]/20 to-[#0A2E22] shadow-[0_0_16px_rgba(212,175,55,0.45)] flex items-center justify-center">
          <div className="h-4 w-4 rounded-full border border-[#F3E5AB]/70 bg-[#D4AF37]/40" />
        </div>
      </div>
    </div>
  );
}

interface MedallionSealProps {
  onOpen: () => void;
  isOpening: boolean;
}

/**
 * Glowing circular antique gold Mughal medallion centered on the doors.
 */
export function MedallionSeal({ onOpen, isOpening }: MedallionSealProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={isOpening}
      aria-label="Tap to open the Nikah invitation doors"
      className={`group relative flex h-36 w-36 sm:h-44 sm:w-44 cursor-pointer items-center justify-center rounded-full transition-all duration-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A2E22] ${
        isOpening
          ? "scale-125 opacity-0 pointer-events-none"
          : "animate-medallion-pulse hover:scale-105 active:scale-95"
      }`}
    >
      {/* Ambient radiant halo */}
      <span
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-radial from-[#D4AF37]/40 via-[#D4AF37]/12 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Slowly rotating Mughal sunburst SVG ring */}
      <svg
        viewBox="0 0 220 220"
        className="animate-halo-spin absolute inset-0 h-full w-full drop-shadow-[0_0_18px_rgba(212,175,55,0.65)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="seal-ring-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="75%" stopColor="#9C7A1F" />
            <stop offset="100%" stopColor="#F3E5AB" />
          </linearGradient>
        </defs>
        {/* 16 scalloped Mughal lotus rays */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = idx * 22.5;
          return (
            <path
              key={angle}
              d="M110 4 L117 20 L103 20 Z"
              transform={`rotate(${angle} 110 110)`}
              fill="url(#seal-ring-gold)"
              fillOpacity={idx % 2 === 0 ? "0.95" : "0.6"}
            />
          );
        })}
        <circle
          cx="110"
          cy="110"
          r="90"
          fill="none"
          stroke="url(#seal-ring-gold)"
          strokeWidth="2.5"
        />
        <circle
          cx="110"
          cy="110"
          r="84"
          fill="none"
          stroke="#F3E5AB"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>

      {/* Inner scalloped filigree ring rotating slowly in reverse */}
      <svg
        viewBox="0 0 200 200"
        className="animate-halo-spin-reverse absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = idx * 30;
          return (
            <circle
              key={angle}
              cx="100"
              cy="14"
              r="3"
              transform={`rotate(${angle} 100 100)`}
              fill="#FFF3C4"
              fillOpacity="0.85"
            />
          );
        })}
      </svg>

      {/* Solid brushed antique gold disc */}
      <div
        className="relative z-10 flex h-[74%] w-[74%] flex-col items-center justify-center rounded-full border-2 border-[#FFF0B8]/80 shadow-inner"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #FFF3C4 0%, #E6C767 28%, #D4AF37 64%, #9A7418 100%)",
        }}
      >
        {/* Inner deep emerald ring accent */}
        <div className="flex h-[88%] w-[88%] flex-col items-center justify-center rounded-full border border-[#0A2E22]/55 bg-gradient-to-b from-[#0D3A2B]/95 to-[#061D15]/95 px-2 text-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]">
          <span className="mb-1 text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#F3E5AB]/80 font-display">
            ✦ Nikah ✦
          </span>
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#F9F6F0] drop-shadow-[0_1px_4px_rgba(212,175,55,0.5)]">
            Tap to Open
          </span>
          <span className="mt-1.5 h-[1px] w-10 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        </div>
      </div>
    </button>
  );
}

/**
 * Ornate Mughal Tiered Crystal & Gold Chandelier (Fanoos) for the Sheesh Mahal ceiling.
 */
export function RoyalChandelier({
  size = "lg",
  className = "",
}: {
  size?: "sm" | "lg";
  className?: string;
}) {
  const uid = useId();
  const glowId = `ch-glow-${uid}`;
  const goldId = `ch-gold-${uid}`;
  const isLarge = size === "lg";
  return (
    <div
      className={`pointer-events-none select-none animate-chandelier-sway ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 220"
        className={isLarge ? "h-32 w-32 sm:h-40 sm:w-40" : "h-24 w-24 sm:h-28 sm:w-28"}
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#F3E5AB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#946F14" />
          </linearGradient>
        </defs>

        {/* Warm ambient halo behind chandelier */}
        <circle cx="110" cy="115" r="88" fill={`url(#${glowId})`} />

        {/* Hanging chain & canopy */}
        <line x1="110" y1="0" x2="110" y2="38" stroke={`url(#${goldId})`} strokeWidth="2.5" />
        <path d="M96 4 Q110 14, 124 4 Z" fill={`url(#${goldId})`} />
        <circle cx="110" cy="40" r="6" fill={`url(#${goldId})`} />

        {/* Upper crystal crown */}
        <path
          d="M72 72 Q110 42, 148 72 L138 82 Q110 60, 82 82 Z"
          fill="none"
          stroke={`url(#${goldId})`}
          strokeWidth="2"
        />
        <path
          d="M110 42 L110 156"
          stroke={`url(#${goldId})`}
          strokeWidth="2"
        />

        {/* Upper glowing candle bulbs */}
        {[68, 92, 128, 152].map((cx) => (
          <g key={`top-${cx}`}>
            <path
              d={`M110 86 Q${cx} 92, ${cx} 74`}
              fill="none"
              stroke={`url(#${goldId})`}
              strokeWidth="1.5"
            />
            <circle cx={cx} cy="68" r="5.5" fill="#FFF7D6" opacity="0.9" />
            <circle cx={cx} cy="68" r="11" fill="#F3E5AB" opacity="0.28" />
          </g>
        ))}

        {/* Grand Main Scalloped Tier */}
        <ellipse
          cx="110"
          cy="104"
          rx="68"
          ry="12"
          fill="#0A2E22"
          fillOpacity="0.45"
          stroke={`url(#${goldId})`}
          strokeWidth="2.4"
        />
        {/* Main tier candles */}
        {[46, 68, 90, 110, 130, 152, 174].map((cx, i) => (
          <g key={`mid-${cx}`}>
            <rect x={cx - 1.5} y="92" width="3" height="10" fill="#F9F6F0" />
            <ellipse
              cx={cx}
              cy={88 - (i % 2)}
              rx="3"
              ry="5"
              fill="#FFF9E2"
            />
            <circle cx={cx} cy="88" r="10" fill="#F3E5AB" opacity="0.32" />
          </g>
        ))}

        {/* Hanging crystal teardrops (Sheesh Mahal glass prisms) */}
        {[52, 66, 80, 95, 110, 125, 140, 154, 168].map((cx, idx) => {
          const dropLen = idx % 2 === 0 ? 28 : 20;
          return (
            <g key={`prism-${cx}`}>
              <line
                x1={cx}
                y1="114"
                x2={cx}
                y2={114 + dropLen}
                stroke="#F3E5AB"
                strokeOpacity="0.7"
                strokeWidth="0.9"
              />
              <polygon
                points={`${cx},${114 + dropLen} ${cx - 3.5},${120 + dropLen} ${cx},${127 + dropLen} ${cx + 3.5},${120 + dropLen}`}
                fill="#F9F6F0"
                fillOpacity="0.88"
                stroke="#D4AF37"
                strokeWidth="0.6"
              />
            </g>
          );
        })}

        {/* Lower Tier & Finial */}
        <ellipse
          cx="110"
          cy="142"
          rx="36"
          ry="7"
          fill="none"
          stroke={`url(#${goldId})`}
          strokeWidth="2"
        />
        <path
          d="M84 146 Q110 176, 136 146"
          fill="none"
          stroke="#F3E5AB"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <polygon
          points="110,164 104,178 110,192 116,178"
          fill="#FFF3C4"
          stroke="#D4AF37"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/**
 * Sheesh Mahal Illuminated Archway & Mirror-Mosaic Frame.
 */
export function SheeshMahalArch({ children }: { children: React.ReactNode }) {
  // Deterministic Sheesh Mahal mirror-mosaic sparkle facets along the arch spandrels
  const mirrorFacets = [
    { x: "12%", y: "14%", delay: "0s", dur: "3.6s" },
    { x: "20%", y: "9%", delay: "0.9s", dur: "4.2s" },
    { x: "80%", y: "9%", delay: "1.4s", dur: "3.8s" },
    { x: "88%", y: "14%", delay: "0.4s", dur: "4.5s" },
    { x: "8%", y: "26%", delay: "1.8s", dur: "3.9s" },
    { x: "92%", y: "26%", delay: "0.7s", dur: "4.1s" },
    { x: "14%", y: "42%", delay: "2.1s", dur: "4.4s" },
    { x: "86%", y: "42%", delay: "1.1s", dur: "3.7s" },
    { x: "10%", y: "66%", delay: "0.3s", dur: "4.6s" },
    { x: "90%", y: "66%", delay: "1.9s", dur: "3.5s" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[460px] sm:max-w-[540px] px-3 sm:px-4">
      {/* Warm golden archway aura behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-8 rounded-t-[260px] bg-radial from-[#D4AF37]/25 via-[#D4AF37]/8 to-transparent blur-2xl"
      />

      {/* Arch container */}
      <div className="relative overflow-hidden rounded-t-[220px] sm:rounded-t-[260px] rounded-b-2xl border border-[#D4AF37]/55 bg-gradient-to-b from-[#0E3D2D]/95 via-[#0A2E22]/95 to-[#061D15]/98 px-9 pt-28 pb-14 sm:px-14 sm:pt-32 sm:pb-16 shadow-[0_0_70px_rgba(212,175,55,0.22),inset_0_0_60px_rgba(212,175,55,0.14)]">
        {/* Sheesh Mahal Mirror-Mosaic Geometric Backdrop SVG */}
        <svg
          viewBox="0 0 500 660"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="arch-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9C7A1F" />
              <stop offset="30%" stopColor="#F3E5AB" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="85%" stopColor="#FFF0B8" />
              <stop offset="100%" stopColor="#9C7A1F" />
            </linearGradient>

            {/* Sheesh Mahal reflective mirror-mosaic (Ainakari) */}
            <pattern
              id="sheesh-mosaic"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <polygon
                points="18,2 34,18 18,34 2,18"
                fill="#F9F6F0"
                fillOpacity="0.035"
                stroke="#D4AF37"
                strokeOpacity="0.22"
                strokeWidth="0.7"
              />
              <polygon
                points="18,8 28,18 18,28 8,18"
                fill="#F3E5AB"
                fillOpacity="0.045"
                stroke="#F3E5AB"
                strokeOpacity="0.18"
                strokeWidth="0.5"
              />
              <circle cx="18" cy="18" r="1.5" fill="#FFF3C4" fillOpacity="0.4" />
            </pattern>

            <radialGradient id="sanctuary-light" cx="50%" cy="32%" r="60%">
              <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#0A2E22" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Mirror mosaic on outer spandrels */}
          <rect x="0" y="0" width="500" height="660" fill="url(#sheesh-mosaic)" />
          <rect x="0" y="0" width="500" height="660" fill="url(#sanctuary-light)" />

          {/* Grand Scalloped Cusped Mughal Arch (Mehrab) */}
          <path
            d="M 38 640
               L 38 232
               C 38 192, 62 174, 82 160
               C 90 128, 120 112, 148 102
               C 164 72, 196 58, 224 48
               C 236 38, 244 28, 250 18
               C 256 28, 264 38, 276 48
               C 304 58, 336 72, 352 102
               C 380 112, 410 128, 418 160
               C 438 174, 462 192, 462 232
               L 462 640"
            fill="#072219"
            fillOpacity="0.62"
            stroke="url(#arch-gold)"
            strokeWidth="3"
          />

          {/* Secondary delicate inner arch border */}
          <path
            d="M 54 634
               L 54 240
               C 54 204, 76 188, 96 175
               C 104 146, 132 130, 158 120
               C 172 92, 202 78, 228 68
               C 238 58, 246 48, 250 40
               C 254 48, 262 58, 272 68
               C 298 78, 328 92, 342 120
               C 368 130, 396 146, 404 175
               C 424 188, 446 204, 446 240
               L 446 634"
            fill="none"
            stroke="#F3E5AB"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />

          {/* Left & Right Carved Mughal Pillars (Sotoon) */}
          <g opacity="0.85">
            <rect x="24" y="232" width="14" height="408" fill="#0B3325" stroke="url(#arch-gold)" strokeWidth="1.2" />
            <rect x="462" y="232" width="14" height="408" fill="#0B3325" stroke="url(#arch-gold)" strokeWidth="1.2" />
            {/* Pillar Capitals */}
            <path d="M18 232 L44 232 L38 214 L24 214 Z" fill="url(#arch-gold)" />
            <path d="M456 232 L482 232 L476 214 L462 214 Z" fill="url(#arch-gold)" />
          </g>

          {/* Top Finial / Kalash crest */}
          <circle cx="250" cy="18" r="4.5" fill="#FFF3C4" />
        </svg>

        {/* Twinkling Sheesh Mahal mirror flecks */}
        {mirrorFacets.map((facet, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="animate-sheesh-twinkle pointer-events-none absolute h-1.5 w-1.5 rotate-45 bg-[#FFF6D6] shadow-[0_0_8px_#F3E5AB]"
            style={
              {
                left: facet.x,
                top: facet.y,
                "--t-delay": facet.delay,
                "--t-duration": facet.dur,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Interior Archway Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

/**
 * Glowing Mughal Candle Cluster placed at the bottom of the Sheesh Mahal archway.
 */
export function CandleCluster() {
  const candles = [
    { height: 42, width: 12, delay: "0.2s", side: "outer" },
    { height: 58, width: 14, delay: "0.7s", side: "mid" },
    { height: 70, width: 16, delay: "0.1s", side: "inner" },
    { height: 52, width: 14, delay: "1.1s", side: "center-left" },
    { height: 64, width: 15, delay: "0.5s", side: "center-right" },
    { height: 72, width: 16, delay: "0.9s", side: "inner-r" },
    { height: 54, width: 14, delay: "0.4s", side: "mid-r" },
    { height: 40, width: 12, delay: "1.3s", side: "outer-r" },
  ];

  return (
    <div
      className="pointer-events-none relative mx-auto flex w-full max-w-lg items-end justify-center gap-3 sm:gap-5 px-4 pt-4 select-none"
      aria-hidden="true"
    >
      {/* Warm golden floor reflection glow */}
      <div className="animate-candle-aura absolute -bottom-3 left-1/2 h-24 w-[92%] -translate-x-1/2 rounded-full bg-radial from-[#F3E5AB]/45 via-[#D4AF37]/20 to-transparent blur-xl" />

      {candles.map((c, idx) => (
        <div
          key={idx}
          className={`relative flex flex-col items-center ${
            idx === 0 || idx === candles.length - 1 ? "hidden xs:flex sm:flex" : "flex"
          }`}
        >
          {/* Ambient flame halo */}
          <div
            className="animate-candle-aura absolute -top-7 h-12 w-12 rounded-full bg-radial from-[#FFE699]/65 via-[#D4AF37]/22 to-transparent blur-md"
            style={{ animationDelay: c.delay }}
          />

          {/* Multi-layered flickering flame */}
          <div
            className="animate-candle-flicker relative mb-0.5 flex items-end justify-center"
            style={{ animationDelay: c.delay }}
          >
            <span className="block h-5 w-2.5 rounded-full bg-gradient-to-t from-[#E89B2D] via-[#FFD966] to-[#FFFDF5] shadow-[0_0_12px_rgba(255,217,102,0.95)]" />
            <span className="absolute bottom-0.5 h-2.5 w-1 rounded-full bg-[#FFFDF8]" />
          </div>

          {/* Wick */}
          <span className="h-1 w-[1.5px] bg-[#1E1E1E]" />

          {/* Ivory Marble Wax Pillar */}
          <div
            className="relative rounded-t-sm border-x border-t border-[#F3E5AB]/50 shadow-[inset_0_4px_10px_rgba(255,230,153,0.45)]"
            style={{
              height: `${c.height}px`,
              width: `${c.width}px`,
              background:
                "linear-gradient(180deg, #FFFDF7 0%, #F9F6F0 40%, #DFD3BA 100%)",
            }}
          />

          {/* Antique Gold Brass Holder Base */}
          <div
            className="h-2.5 rounded-t-sm border-t border-[#FFF0B8]/70 shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
            style={{
              width: `${c.width + 8}px`,
              background:
                "linear-gradient(90deg, #8A6914 0%, #E8C766 48%, #8A6914 100%)",
            }}
          />
          <div
            className="h-1.5 rounded-b-sm"
            style={{
              width: `${c.width + 12}px`,
              background:
                "linear-gradient(90deg, #6E520E 0%, #D4AF37 50%, #6E520E 100%)",
            }}
          />
        </div>
      ))}
    </div>
  );
}
