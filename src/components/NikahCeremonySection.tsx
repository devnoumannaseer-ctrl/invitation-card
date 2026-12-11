"use client";

import React, { useState } from "react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Dip9GqRxZX487DpP6?g_st=aw";

function buildNikahIcs(): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nuaman & Mahnoor//Nikah Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:nuaman-mahnoor-nikah-20270101@nikah-invite",
    "DTSTAMP:20261211T000000Z",
    // 12:00 PM PKT (UTC+5) = 07:00 UTC
    "DTSTART:20270101T070000Z",
    "DTEND:20270101T100000Z",
    "SUMMARY:Nikah Ceremony — Nuaman Naseer & Mahnoor Tahir",
    "DESCRIPTION:With the blessings of Allah\\, Nuaman Naseer & Mahnoor Tahir invite you to celebrate their Nikah Ceremony at 12:00 PM (Dupehar). Directions: https://maps.app.goo.gl/Dip9GqRxZX487DpP6?g_st=aw",
    "LOCATION:Safia Form House\\, Barki Road",
    "URL:https://maps.app.goo.gl/Dip9GqRxZX487DpP6?g_st=aw",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

/**
 * Section 5 (Nikah Ceremony Details):
 * Centered ornate Mughal archway window frame with emerald (#0A2E22) and
 * gold (#D4AF37) detailing on a textured ivory marble (#F9F6F0) background.
 */
export function NikahCeremonySection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadIcs = () => {
    const icsContent = buildNikahIcs();
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nuaman-mahnoor-nikah.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <section
      id="nikah-ceremony"
      aria-label="Nikah Ceremony Details"
      className="ivory-marble-surface relative overflow-hidden px-4 pt-4 pb-20 sm:px-6 sm:pt-8 sm:pb-28 text-[#1E1E1E]"
    >
      {/* Delicate Mughal Divider Between Letter and Ceremony Window */}
      <div className="mx-auto mb-12 flex max-w-xs items-center justify-center gap-3 text-[#9A7418]">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#D4AF37]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
      </div>

      {/* Centered Ornate Mughal Archway Window Frame */}
      <div className="relative mx-auto w-full max-w-[460px] sm:max-w-[520px]">
        {/* Soft ambient shadow behind the emerald & gold window */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-t-[240px] bg-radial from-[#D4AF37]/22 via-transparent to-transparent blur-xl"
        />

        {/* Emerald & Gold Window Frame */}
        <div className="relative overflow-hidden rounded-t-[220px] sm:rounded-t-[250px] rounded-b-2xl border-2 border-[#D4AF37]/85 bg-gradient-to-b from-[#0E3D2D] via-[#0A2E22] to-[#061D15] px-7 pt-24 pb-12 sm:px-12 sm:pt-28 sm:pb-14 shadow-[0_28px_70px_rgba(10,46,34,0.28),inset_0_0_50px_rgba(212,175,55,0.12)]">
          {/* Ornate Mughal Window Arch & Pillar SVG Detailing */}
          <svg
            viewBox="0 0 480 620"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="ceremony-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9C7A1F" />
                <stop offset="30%" stopColor="#F3E5AB" />
                <stop offset="55%" stopColor="#D4AF37" />
                <stop offset="85%" stopColor="#FFF0B8" />
                <stop offset="100%" stopColor="#9C7A1F" />
              </linearGradient>
              <pattern
                id="ceremony-jali"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.18"
                  strokeWidth="0.7"
                />
                <circle cx="16" cy="16" r="1.2" fill="#F3E5AB" fillOpacity="0.25" />
              </pattern>
            </defs>

            {/* Subtle Jali texture across outer window spandrels */}
            <rect x="0" y="0" width="480" height="620" fill="url(#ceremony-jali)" />

            {/* Multi-cusped Mughal Mehrab Window Arch */}
            <path
              d="M 32 602
                 L 32 222
                 C 32 184, 56 168, 76 154
                 C 86 122, 114 106, 142 96
                 C 158 68, 190 54, 218 44
                 C 228 34, 235 24, 240 16
                 C 245 24, 252 34, 262 44
                 C 290 54, 322 68, 338 96
                 C 366 106, 394 122, 404 154
                 C 424 168, 448 184, 448 222
                 L 448 602 Z"
              fill="#072219"
              fillOpacity="0.74"
              stroke="url(#ceremony-gold)"
              strokeWidth="2.8"
            />

            {/* Inner delicate gold arch filigree */}
            <path
              d="M 46 594
                 L 46 230
                 C 46 196, 68 180, 88 168
                 C 98 138, 124 124, 150 114
                 C 164 88, 194 74, 222 64
                 C 231 54, 236 45, 240 38
                 C 244 45, 249 54, 258 64
                 C 286 74, 316 88, 330 114
                 C 356 124, 382 138, 392 168
                 C 412 180, 434 196, 434 230
                 L 434 594 Z"
              fill="none"
              stroke="#F3E5AB"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />

            {/* Fluted Side Columns & Capitals */}
            <rect x="20" y="222" width="12" height="380" fill="#0B3325" stroke="url(#ceremony-gold)" strokeWidth="1.1" />
            <rect x="448" y="222" width="12" height="380" fill="#0B3325" stroke="url(#ceremony-gold)" strokeWidth="1.1" />
            <path d="M15 222 L37 222 L32 206 L20 206 Z" fill="url(#ceremony-gold)" />
            <path d="M443 222 L465 222 L460 206 L448 206 Z" fill="url(#ceremony-gold)" />

            {/* Top Kalash Finial */}
            <circle cx="240" cy="16" r="4" fill="#FFF3C4" />
          </svg>

          {/* Window Content */}
          <div className="relative z-10 flex flex-col items-center text-center text-[#F9F6F0]">
            {/* Eyebrow */}
            <p className="font-display text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#F3E5AB]/85">
              ✦ Sacred Union ✦
            </p>

            {/* Title */}
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-gold-foil drop-shadow-[0_2px_12px_rgba(212,175,55,0.28)]">
              Nikah Ceremony
            </h2>

            {/* Gold Divider */}
            <div className="my-5 flex items-center justify-center gap-2.5">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F3E5AB]" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Event Details Stack */}
            <dl className="w-full max-w-[320px] space-y-5">
              {/* Date */}
              <div className="flex flex-col items-center border-b border-[#D4AF37]/25 pb-4">
                <dt className="font-display text-[10px] tracking-[0.26em] uppercase text-[#D4AF37]">
                  Date
                </dt>
                <dd className="mt-1 font-serif text-xl sm:text-2xl text-[#F9F6F0]">
                  Friday, January 01, 2027
                </dd>
              </div>

              {/* Time */}
              <div className="flex flex-col items-center border-b border-[#D4AF37]/25 pb-4">
                <dt className="font-display text-[10px] tracking-[0.26em] uppercase text-[#D4AF37]">
                  Time
                </dt>
                <dd className="mt-1 font-serif text-xl sm:text-2xl text-[#F9F6F0]">
                  12:00 PM <span className="italic text-[#F3E5AB]/90">(Dupehar)</span>
                </dd>
              </div>

              {/* Venue */}
              <div className="flex flex-col items-center">
                <dt className="font-display text-[10px] tracking-[0.26em] uppercase text-[#D4AF37]">
                  Venue
                </dt>
                <dd className="mt-1 font-serif text-xl sm:text-2xl leading-snug text-[#F9F6F0]">
                  Safia Form House
                  <span className="block font-sans text-xs sm:text-sm tracking-wide text-[#F3E5AB]/80 mt-0.5">
                    Barki Road
                  </span>
                </dd>
              </div>
            </dl>

            {/* Two Interactive Gold-Outlined Buttons */}
            <div className="mt-8 flex w-full max-w-[340px] flex-col sm:flex-row items-center justify-center gap-3">
              {/* 1. Directions Button */}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full sm:flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37] bg-[#0A2E22]/75 px-5 font-display text-[11px] tracking-[0.16em] uppercase text-[#F3E5AB] shadow-[0_0_20px_rgba(212,175,55,0.16)] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#0A2E22] hover:shadow-[0_0_26px_rgba(212,175,55,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
                  />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                <span>Directions</span>
              </a>

              {/* 2. Add to Calendar Button */}
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex h-11 w-full sm:flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37] bg-[#0A2E22]/75 px-5 font-display text-[11px] tracking-[0.16em] uppercase text-[#F3E5AB] shadow-[0_0_20px_rgba(212,175,55,0.16)] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#0A2E22] hover:shadow-[0_0_26px_rgba(212,175,55,0.4)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                  <path strokeLinecap="round" d="M8 3v4M16 3v4M3.5 10h17" />
                </svg>
                <span>{downloaded ? "Saved (.ics)" : "Add to Calendar"}</span>
              </button>
            </div>

            {downloaded && (
              <p
                role="status"
                className="mt-3 font-sans text-xs text-[#F3E5AB]/90"
              >
                ✦ Calendar invite downloaded (nuaman-mahnoor-nikah.ics)
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
