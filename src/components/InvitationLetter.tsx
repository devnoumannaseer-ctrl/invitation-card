"use client";

import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useRef, useState } from "react";

interface InvitationLetterProps {
  canAutoOpen: boolean;
}

type EnvelopePhase = "closed" | "unsealing" | "open";

function GuestLetterHeading() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("guest")?.trim();
  const guestLabel = rawGuest && rawGuest.length > 0 ? rawGuest : "OUR DEAR GUEST";

  return (
    <h2 className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-[0.2em] uppercase text-[#0A2E22]">
      A LETTER FOR {guestLabel}
    </h2>
  );
}

/**
 * Section 3 (The Invitation Letter):
 * Textured ivory marble (#F9F6F0) backdrop featuring an ornate emerald-and-gold
 * keepsake box/envelope with a gold seal that opens smoothly when tapped or scrolled
 * into view to reveal a cream parchment card.
 */
export function InvitationLetter({
  canAutoOpen,
}: InvitationLetterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const [phase, setPhase] = useState<EnvelopePhase>("closed");
  const [hasAutoTriggered, setHasAutoTriggered] = useState(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const triggerOpen = () => {
    if (phase !== "closed") return;
    clearTimers();
    setPhase("unsealing");
    const openTimer = window.setTimeout(() => {
      setPhase("open");
    }, 520);
    timersRef.current.push(openTimer);
  };

  const handleClose = () => {
    clearTimers();
    setPhase("closed");
  };

  // Scroll-into-view trigger (only activates once the Cover Gate is opened)
  useEffect(() => {
    if (!canAutoOpen || hasAutoTriggered || phase !== "closed") return;
    const node = sectionRef.current;
    if (!node) return;

    let delayTimer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          setHasAutoTriggered(true);
          delayTimer = window.setTimeout(() => {
            setPhase("unsealing");
            const openTimer = window.setTimeout(() => {
              setPhase("open");
            }, 520);
            timersRef.current.push(openTimer);
          }, 500);
          observer.disconnect();
        }
      },
      { threshold: [0.4] }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (delayTimer) window.clearTimeout(delayTimer);
    };
  }, [canAutoOpen, hasAutoTriggered, phase]);

  const isOpen = phase === "open";
  const isUnsealingOrOpen = phase !== "closed";

  return (
    <section
      ref={sectionRef}
      id="invitation-letter"
      aria-label="The Invitation Letter"
      className="ivory-marble-surface relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 text-[#1E1E1E]"
    >
      {/* Top royal gold architectural trim separating Emerald chamber from Ivory Marble */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#0A2E22] via-[#D4AF37] to-[#0A2E22]"
      />

      {/* Subtle SVG marble vein overlay */}
      <svg
        viewBox="0 0 800 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <path
          d="M-40 160 Q180 210, 320 120 T690 190 T840 90"
          fill="none"
          stroke="#C8B99B"
          strokeWidth="1.4"
        />
        <path
          d="M-20 480 Q210 420, 420 510 T830 430"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <path
          d="M40 760 Q280 690, 520 780 T840 710"
          fill="none"
          stroke="#C8B99B"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Small Section Eyebrow */}
        <div className="mb-7 flex items-center gap-3 text-[#9A7418]">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="font-display text-[10px] sm:text-xs tracking-[0.28em] uppercase">
            Royal Parchment
          </span>
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Keepsake Box / Envelope Stage */}
        <div className="envelope-stage relative w-full">
          {/* Closed & 3D Unsealing Emerald-and-Gold Keepsake Envelope */}
          <div
            className={`relative mx-auto w-full max-w-[460px] transition-all duration-700 ${
              isOpen
                ? "pointer-events-none opacity-0 scale-95 h-0 overflow-hidden"
                : "opacity-100 scale-100"
            }`}
          >
            <button
              type="button"
              onClick={triggerOpen}
              disabled={isUnsealingOrOpen}
              aria-label="Open the emerald and gold invitation envelope"
              className="group relative block w-full aspect-[15/10] cursor-pointer overflow-visible rounded-xl border-2 border-[#D4AF37]/80 bg-[#0A2E22] text-left shadow-[0_24px_55px_rgba(10,46,34,0.32),0_0_30px_rgba(212,175,55,0.18)] transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {/* Emerald velvet box interior & subtle peeking cream parchment */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden rounded-[10px]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, #114433 0%, #0A2E22 55%, #061D15 100%)",
                }}
              >
                {/* Cream parchment peeking upward while unsealing */}
                <div
                  className={`cream-parchment absolute inset-x-5 top-3 bottom-3 rounded-lg border border-[#D4AF37]/70 transition-transform duration-700 ${
                    isUnsealingOrOpen ? "-translate-y-4 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                />
              </div>

              {/* Lower Keepsake Pocket Overlay */}
              <svg
                viewBox="0 0 460 306"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-[10px]"
              >
                <defs>
                  <linearGradient id="env-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9C7A1F" />
                    <stop offset="35%" stopColor="#F3E5AB" />
                    <stop offset="65%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#8F6B14" />
                  </linearGradient>
                </defs>
                {/* Lower pocket body */}
                <path
                  d="M 0 18 L 230 176 L 460 18 L 460 306 L 0 306 Z"
                  fill="#0A2E22"
                  fillOpacity="0.96"
                />
                <rect
                  x="12"
                  y="12"
                  width="436"
                  height="282"
                  rx="6"
                  fill="none"
                  stroke="url(#env-gold)"
                  strokeWidth="1.5"
                  strokeOpacity="0.82"
                />
                <rect
                  x="20"
                  y="20"
                  width="420"
                  height="266"
                  rx="4"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                />
                {/* Lower side diagonal pocket creases */}
                <path
                  d="M 14 292 L 168 130 M 446 292 L 292 130"
                  stroke="#D4AF37"
                  strokeOpacity="0.38"
                  strokeWidth="1.1"
                />
                {/* Corner Mughal Lotus Ornaments */}
                <circle cx="32" cy="274" r="5" fill="none" stroke="#F3E5AB" strokeOpacity="0.6" strokeWidth="1" />
                <circle cx="428" cy="274" r="5" fill="none" stroke="#F3E5AB" strokeOpacity="0.6" strokeWidth="1" />
              </svg>

              {/* 3D Hinged Top Envelope Flap */}
              <div
                aria-hidden="true"
                className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[62%] ${
                  isUnsealingOrOpen ? "is-open" : ""
                }`}
              >
                <svg
                  viewBox="0 0 460 190"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                >
                  <path
                    d="M 2 2 L 458 2 L 458 18 L 230 176 L 2 18 Z"
                    fill="#08261B"
                    stroke="#D4AF37"
                    strokeWidth="2"
                  />
                  <path
                    d="M 18 12 L 442 12 L 230 162 Z"
                    fill="none"
                    stroke="#F3E5AB"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Embossed Circular Gold Seal in Center */}
              <div
                className={`relative z-30 flex h-full flex-col items-center justify-center pt-5 transition-all duration-500 ${
                  isUnsealingOrOpen ? "opacity-0 scale-110" : "opacity-100 scale-100"
                }`}
              >
                <div
                  className="animate-medallion-pulse flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#FFF0B8]/85 shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 28%, #FFF3C4 0%, #E6C767 30%, #D4AF37 68%, #9A7418 100%)",
                  }}
                >
                  <div className="flex h-[84%] w-[84%] flex-col items-center justify-center rounded-full border border-[#0A2E22]/50 bg-[#0A2E22]/90 text-center">
                    <span className="font-script text-lg sm:text-xl leading-none text-[#F3E5AB]">
                      N &amp; M
                    </span>
                    <span className="mt-1 font-display text-[7px] sm:text-[8px] tracking-[0.2em] uppercase text-[#D4AF37]">
                      Seal
                    </span>
                  </div>
                </div>
                <span className="mt-4 rounded-full border border-[#D4AF37]/40 bg-[#061D15]/85 px-4 py-1 font-display text-[10px] tracking-[0.2em] uppercase text-[#F3E5AB] transition-colors group-hover:border-[#F3E5AB] group-hover:text-white">
                  Tap to Open Letter
                </span>
              </div>
            </button>
          </div>

          {/* Revealed Cream Parchment Card Emerging from the Keepsake Box */}
          <div
            className={`transition-all duration-900 ease-out ${
              isOpen
                ? "opacity-100 translate-y-0 scale-100"
                : "pointer-events-none opacity-0 translate-y-12 scale-95 h-0 overflow-hidden"
            }`}
          >
            {/* Outer Emerald & Gold Keepsake Tray Frame Holding the Parchment */}
            <div className="relative rounded-2xl border-2 border-[#D4AF37]/75 bg-gradient-to-b from-[#0A2E22] via-[#08241A] to-[#061D15] p-2.5 sm:p-4 shadow-[0_28px_70px_rgba(10,46,34,0.28),0_0_40px_rgba(212,175,55,0.18)]">
              {/* Top gold envelope flap visual rim */}
              <div
                aria-hidden="true"
                className="mx-auto mb-2 flex items-center justify-center gap-2 text-[#F3E5AB]/85"
              >
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <span className="font-display text-[9px] tracking-[0.28em] uppercase">
                  ✦ Royal Keepsake ✦
                </span>
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>

              {/* Cream Parchment Card */}
              <article className="cream-parchment relative overflow-hidden rounded-xl border border-[#D4AF37]/65 px-5 py-9 sm:px-10 sm:py-12 shadow-[inset_0_0_40px_rgba(212,175,55,0.12)]">
                {/* Inner Double Gold Hairline Border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-lg border border-[#D4AF37]/35"
                />

                {/* Corner Floral Flourishes */}
                <svg
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-3.5 h-6 w-6 text-[#D4AF37]/70"
                >
                  <path
                    d="M2 38 V14 Q2 2 14 2 H38 M8 20 Q8 8 20 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <svg
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-3.5 h-6 w-6 -scale-x-100 text-[#D4AF37]/70"
                >
                  <path
                    d="M2 38 V14 Q2 2 14 2 H38 M8 20 Q8 8 20 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <svg
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 -scale-y-100 text-[#D4AF37]/70"
                >
                  <path
                    d="M2 38 V14 Q2 2 14 2 H38 M8 20 Q8 8 20 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <svg
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 scale-x-[-1] scale-y-[-1] text-[#D4AF37]/70"
                >
                  <path
                    d="M2 38 V14 Q2 2 14 2 H38 M8 20 Q8 8 20 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Dynamic Guest Heading */}
                  <Suspense
                    fallback={
                      <h2 className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-[0.2em] uppercase text-[#0A2E22]">
                        A LETTER FOR OUR DEAR GUEST
                      </h2>
                    }
                  >
                    <GuestLetterHeading />
                  </Suspense>

                  {/* Ornamental Divider */}
                  <div className="my-5 flex items-center gap-3">
                    <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                    <span className="h-2 w-2 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/30" />
                    <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
                  </div>

                  {/* Surah Ar-Rum (30:21) in Elegant Arabic Font */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-2xl sm:text-[1.75rem] leading-[2.05] text-[#0A2E22]"
                  >
                    وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
                  </p>

                  {/* English Translation */}
                  <blockquote className="mt-4 max-w-md font-serif italic text-base sm:text-lg leading-relaxed text-[#1E1E1E]/85">
                    &ldquo;And among His signs is that He created for you mates
                    from among yourselves, that you may dwell in tranquility
                    with them, and He has put love and mercy between your
                    hearts.&rdquo;
                  </blockquote>
                  <cite className="mt-2 not-italic font-display text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#9A7418]">
                    Surah Ar-Rum • 30:21
                  </cite>

                  {/* Delicate Separator */}
                  <div className="my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

                  {/* Heartfelt Invitation Note */}
                  <p className="max-w-md font-sans text-sm sm:text-[15px] leading-relaxed text-[#1E1E1E]/90">
                    With the blessings of Allah, we are beginning our forever.
                    We would be honoured to have you beside us on our Nikah day
                    as we step into this new chapter.
                  </p>

                  {/* Couple Signature */}
                  <p className="mt-5 font-script text-3xl sm:text-4xl text-[#0A2E22]">
                    <span>Nuaman Naseer</span>{" "}
                    <span className="mx-1 text-2xl text-[#9A7418]">&amp;</span>{" "}
                    <span>Mahnoor Tahir</span>
                  </p>

                  {/* Bottom Urdu Line in Nastaliq Style */}
                  <div className="mt-6 w-full border-t border-[#D4AF37]/30 pt-5">
                    <p
                      dir="rtl"
                      lang="ur"
                      className="font-urdu text-lg sm:text-xl leading-[2.4] text-[#0A2E22]"
                    >
                      آپ کی شرکت ہمارے لیے باعث مسرت ہوگی
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* Subtle Control Below Opened Letter */}
            <div className="mt-6 flex items-center justify-center">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#F9F6F0] px-5 font-display text-[10px] tracking-[0.18em] uppercase text-[#0A2E22] transition-colors hover:bg-[#0A2E22]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Close Keepsake Box
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
