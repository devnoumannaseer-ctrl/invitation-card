"use client";

import React, { useEffect, useState } from "react";

// Friday, January 1, 2027 at 12:00 PM PKT (UTC+5) = 07:00:00 UTC
const NIKAH_TARGET_MS = new Date("2027-01-01T07:00:00Z").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(nowMs: number): TimeLeft {
  const diff = NIKAH_TARGET_MS - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Section 6 (Countdown Timer):
 * Deep emerald green (#0A2E22) sanctuary with an intricate antique gold circular
 * astrolabe / celestial dial graphic, "Written in the Stars" heading, and live
 * Days / Hours / Minutes / Seconds countdown to the Nikah ceremony.
 */
export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? pad2(timeLeft.days) : "--" },
    { label: "Hours", value: timeLeft ? pad2(timeLeft.hours) : "--" },
    { label: "Minutes", value: timeLeft ? pad2(timeLeft.minutes) : "--" },
    { label: "Seconds", value: timeLeft ? pad2(timeLeft.seconds) : "--" },
  ];

  return (
    <section
      id="countdown-timer"
      aria-label="Nikah Countdown Timer"
      className="relative overflow-hidden bg-[#0A2E22] px-4 py-20 sm:px-6 sm:py-28 text-[#F9F6F0]"
    >
      {/* Top golden architectural transition line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#061D15] via-[#D4AF37] to-[#061D15]"
      />

      {/* Deep celestial radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(212, 175, 55, 0.16) 0%, rgba(10, 46, 34, 0.65) 45%, #051610 100%)",
        }}
      />

      {/* Centered Rotating Gold Circular Astrolabe / Celestial Dial Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 sm:opacity-35"
      >
        <div className="relative h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]">
          {/* Outer Astrolabe Degree & Star Ring */}
          <svg
            viewBox="0 0 400 400"
            className="animate-halo-spin absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="astrolabe-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9C7A1F" />
                <stop offset="40%" stopColor="#F3E5AB" />
                <stop offset="75%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8F6B14" />
              </linearGradient>
            </defs>

            <circle cx="200" cy="200" r="190" fill="none" stroke="url(#astrolabe-gold)" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="176" fill="none" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1" />
            <circle cx="200" cy="200" r="148" fill="none" stroke="url(#astrolabe-gold)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="118" fill="none" stroke="#F3E5AB" strokeOpacity="0.45" strokeWidth="0.9" />

            {/* 36 Degree Tick Marks */}
            {Array.from({ length: 36 }).map((_, i) => {
              const deg = i * 10;
              return (
                <line
                  key={deg}
                  x1="200"
                  y1="10"
                  x2="200"
                  y2={i % 3 === 0 ? "24" : "18"}
                  stroke="#F3E5AB"
                  strokeOpacity={i % 3 === 0 ? "0.9" : "0.45"}
                  strokeWidth={i % 3 === 0 ? "1.4" : "0.8"}
                  transform={`rotate(${deg} 200 200)`}
                />
              );
            })}

            {/* 8 Celestial Compass Points */}
            {Array.from({ length: 8 }).map((_, i) => {
              const deg = i * 45;
              return (
                <path
                  key={`star-${deg}`}
                  d="M200 32 L205 50 L195 50 Z"
                  fill="#D4AF37"
                  fillOpacity="0.7"
                  transform={`rotate(${deg} 200 200)`}
                />
              );
            })}
          </svg>

          {/* Inner Eccentric Rete / Celestial Arcs Rotating in Reverse */}
          <svg
            viewBox="0 0 400 400"
            className="animate-halo-spin-reverse absolute inset-0 h-full w-full"
          >
            {/* Eccentric ecliptic circle */}
            <circle cx="200" cy="176" r="96" fill="none" stroke="#F3E5AB" strokeOpacity="0.65" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="64" fill="none" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1" />
            {/* Intersecting astrolabe latitude arcs */}
            <ellipse cx="200" cy="200" rx="132" ry="72" fill="none" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.9" />
            <ellipse cx="200" cy="200" rx="72" ry="132" fill="none" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.9" />
            {/* Crescent & Stars */}
            <circle cx="200" cy="200" r="8" fill="#F3E5AB" fillOpacity="0.7" />
            <circle cx="132" cy="132" r="3" fill="#FFF3C4" />
            <circle cx="272" cy="146" r="2.5" fill="#FFF3C4" />
            <circle cx="256" cy="264" r="3" fill="#FFF3C4" />
            <circle cx="144" cy="256" r="2.5" fill="#FFF3C4" />
          </svg>
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* Top Crescent & Star Motif */}
        <div className="mb-4 flex items-center gap-3 text-[#D4AF37]">
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-[#F3E5AB]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.5 3a9 9 0 1 0 8.5 11.9A7 7 0 0 1 12.5 3Z" />
          </svg>
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-gold-foil drop-shadow-[0_4px_18px_rgba(212,175,55,0.28)]">
          Written in the Stars
        </h2>

        <p className="mt-2.5 font-display text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#F3E5AB]/85">
          Counting Down to Our Forever • January 01, 2027
        </p>

        {/* Live Countdown Tiles */}
        {timeLeft?.isPast ? (
          <div className="mt-10 rounded-2xl border border-[#D4AF37]/70 bg-[#061D15]/85 px-8 py-6 shadow-[0_0_40px_rgba(212,175,55,0.2)] backdrop-blur-sm">
            <p className="font-script text-3xl sm:text-4xl text-[#F3E5AB]">
              Nikah Mubarak — Today is the Day
            </p>
          </div>
        ) : (
          <div
            role="timer"
            aria-live="off"
            className="mt-10 grid w-full max-w-lg grid-cols-4 gap-2.5 sm:gap-4"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/65 bg-[#061D15]/82 px-2 py-4 sm:py-6 shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_0_24px_rgba(212,175,55,0.1)] backdrop-blur-sm"
              >
                {/* Tiny corner dot ornaments */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-2 h-1 w-1 rounded-full bg-[#D4AF37]/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 h-1 w-1 rounded-full bg-[#D4AF37]/70"
                />

                <span className="font-serif text-3xl sm:text-5xl font-semibold tabular-nums leading-none text-gold-foil drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">
                  {unit.value}
                </span>
                <span className="mt-2 font-display text-[9px] sm:text-[11px] tracking-[0.2em] uppercase text-[#F3E5AB]/80">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
