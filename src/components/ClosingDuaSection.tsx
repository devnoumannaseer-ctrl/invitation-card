"use client";

import React from "react";
import { GoldenParticles } from "./GoldenParticles";

/**
 * Section 8 (Closing Dua):
 * Full-width illuminated night-time mosque / Sheesh Mahal courtyard panorama
 * featuring the Sunnah Nikah Dua in Arabic and the closing footer.
 */
export function ClosingDuaSection({
  onReplayGate,
}: {
  onReplayGate: () => void;
}) {
  const stars = [
    { x: "9%", y: "14%", delay: "0.2s" },
    { x: "18%", y: "8%", delay: "1.1s" },
    { x: "27%", y: "21%", delay: "2.3s" },
    { x: "38%", y: "10%", delay: "0.7s" },
    { x: "62%", y: "12%", delay: "1.6s" },
    { x: "74%", y: "19%", delay: "0.4s" },
    { x: "83%", y: "9%", delay: "2.1s" },
    { x: "91%", y: "17%", delay: "1.3s" },
  ];

  return (
    <section
      id="closing-dua"
      aria-label="Closing Sunnah Nikah Dua"
      className="relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#04140E] px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 text-[#F9F6F0]"
    >
      {/* Top golden architectural transition border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-2 bg-gradient-to-r from-[#061D15] via-[#D4AF37] to-[#061D15]"
      />

      {/* Deep Twilight / Night Courtyard Sky Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #03100B 0%, #072219 42%, #0A2E22 72%, #051811 100%)",
        }}
      />

      {/* Warm Golden Courtyard Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 88%, rgba(243, 229, 171, 0.22) 0%, rgba(212, 175, 55, 0.1) 42%, transparent 80%)",
        }}
      />

      {/* Twinkling Night Stars */}
      {stars.map((s, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="animate-sheesh-twinkle pointer-events-none absolute h-1.5 w-1.5 rotate-45 bg-[#FFF6D6] shadow-[0_0_8px_#F3E5AB]"
          style={
            {
              left: s.x,
              top: s.y,
              "--t-delay": s.delay,
              "--t-duration": "4.2s",
            } as React.CSSProperties
          }
        />
      ))}

      {/* Subtle Floating Golden Particles */}
      <GoldenParticles />

      {/* Full-width Illuminated Night Mosque & Sheesh Mahal Courtyard Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 sm:h-80 w-full"
      >
        <svg
          viewBox="0 0 1200 360"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="courtyard-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#8A6914" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="lantern-warm" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#F3E5AB" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dome-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E3D2D" />
              <stop offset="100%" stopColor="#051710" />
            </linearGradient>
          </defs>

          {/* Crescent Moon in Upper Right Night Sky */}
          <path
            d="M 960 44 A 24 24 0 1 0 985 78 A 19 19 0 1 1 960 44 Z"
            fill="#F3E5AB"
            opacity="0.88"
          />

          {/* Distant Minarets & Central Grand Mughal Mosque Dome */}
          <g>
            {/* Left Minaret */}
            <rect x="220" y="90" width="22" height="175" fill="#061D15" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M214 90 Q231 62 248 90 Z" fill="#0A2E22" stroke="#F3E5AB" strokeOpacity="0.65" strokeWidth="1.2" />
            <line x1="231" y1="62" x2="231" y2="48" stroke="#F3E5AB" strokeWidth="1.2" />

            {/* Right Minaret */}
            <rect x="958" y="90" width="22" height="175" fill="#061D15" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M952 90 Q969 62 986 90 Z" fill="#0A2E22" stroke="#F3E5AB" strokeOpacity="0.65" strokeWidth="1.2" />
            <line x1="969" y1="62" x2="969" y2="48" stroke="#F3E5AB" strokeWidth="1.2" />

            {/* Left Side Onion Dome */}
            <path
              d="M 350 185 C 350 140, 390 120, 415 98 C 440 120, 480 140, 480 185 Z"
              fill="url(#dome-fill)"
              stroke="#D4AF37"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
            <line x1="415" y1="98" x2="415" y2="80" stroke="#F3E5AB" strokeWidth="1.3" />

            {/* Right Side Onion Dome */}
            <path
              d="M 720 185 C 720 140, 760 120, 785 98 C 810 120, 850 140, 850 185 Z"
              fill="url(#dome-fill)"
              stroke="#D4AF37"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
            <line x1="785" y1="98" x2="785" y2="80" stroke="#F3E5AB" strokeWidth="1.3" />

            {/* Grand Central Mughal Onion Dome */}
            <path
              d="M 505 182 C 498 122, 558 88, 600 52 C 642 88, 702 122, 695 182 Z"
              fill="url(#dome-fill)"
              stroke="url(#courtyard-gold)"
              strokeWidth="1.8"
            />
            <line x1="600" y1="52" x2="600" y2="28" stroke="#F3E5AB" strokeWidth="1.8" />
            <circle cx="600" cy="26" r="3" fill="#FFF3C4" />
          </g>

          {/* Illuminated Sheesh Mahal Courtyard Colonnade Arches */}
          <rect x="0" y="182" width="1200" height="106" fill="#061D15" fillOpacity="0.92" />
          <line x1="0" y1="182" x2="1200" y2="182" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.4" />

          {[120, 260, 400, 540, 660, 800, 940, 1080].map((cx, i) => (
            <g key={`arch-${cx}`}>
              {/* Warm glowing lantern aura inside each courtyard arch */}
              <circle cx={cx} cy="240" r="46" fill="url(#lantern-warm)" />
              {/* Mughal arch cutout */}
              <path
                d={`M ${cx - 42} 288 L ${cx - 42} 232 Q ${cx - 42} 205 ${cx} 195 Q ${cx + 42} 205 ${cx + 42} 232 L ${cx + 42} 288 Z`}
                fill="#0D3A2A"
                fillOpacity="0.72"
                stroke="#D4AF37"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
              {/* Hanging courtyard lantern */}
              <line x1={cx} y1="196" x2={cx} y2="220" stroke="#F3E5AB" strokeWidth="0.9" />
              <ellipse cx={cx} cy="226" rx="4.5" ry="7" fill="#FFF7D6" opacity={i % 2 === 0 ? "0.95" : "0.8"} />
            </g>
          ))}

          {/* Courtyard Marble Terrace & Shimmering Reflection Pool */}
          <rect x="0" y="288" width="1200" height="72" fill="#04130D" />
          <line x1="0" y1="288" x2="1200" y2="288" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.4" />

          {/* Golden Reflection Ripples in Courtyard Pool */}
          {[320, 440, 560, 640, 760, 880].map((rx, idx) => (
            <ellipse
              key={`ripple-${rx}`}
              cx={rx}
              cy={314 + (idx % 2) * 14}
              rx={28 + (idx % 3) * 8}
              ry="2.2"
              fill="#F3E5AB"
              fillOpacity="0.24"
            />
          ))}
        </svg>
      </div>

      {/* Foreground Content: Sunnah Nikah Dua */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-3 text-[#D4AF37]">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="font-display text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#F3E5AB]/90">
            Sunnah Nikah Dua
          </span>
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Illuminated Dua Sanctuary Card */}
        <div className="w-full rounded-2xl border border-[#D4AF37]/45 bg-[#061D15]/78 px-6 py-8 sm:px-10 sm:py-10 shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_0_36px_rgba(212,175,55,0.1)] backdrop-blur-sm">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl sm:text-4xl leading-[2] text-gold-foil drop-shadow-[0_2px_16px_rgba(212,175,55,0.3)]"
          >
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>

          <p className="mt-4 mx-auto max-w-lg font-serif italic text-sm sm:text-base leading-relaxed text-[#F9F6F0]/85">
            &ldquo;May Allah bless you both, shower His blessings upon you, and
            unite you together in goodness.&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <footer className="relative z-20 mt-20 sm:mt-24 flex flex-col items-center gap-3 text-center">
        <p className="font-serif italic text-base sm:text-lg tracking-wide text-[#F3E5AB] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          With love, Nuaman &amp; Mahnoor
        </p>
        <button
          type="button"
          onClick={onReplayGate}
          className="cursor-pointer rounded-full border border-[#D4AF37]/45 bg-[#061D15]/75 px-5 py-1.5 font-display text-[10px] tracking-[0.18em] uppercase text-[#F3E5AB]/90 backdrop-blur-sm transition-colors hover:border-[#F3E5AB] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          Replay Royal Entrance
        </button>
      </footer>
    </section>
  );
}
