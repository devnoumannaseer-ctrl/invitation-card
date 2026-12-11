"use client";

import React from "react";
import { GoldenParticles } from "./GoldenParticles";
import {
  CandleCluster,
  RoyalChandelier,
  SheeshMahalArch,
} from "./MughalPatterns";

interface HeroRevealProps {
  isRevealed: boolean;
  onScrollDown: () => void;
}

/**
 * Section 2 (Hero Reveal):
 * Illuminated Sheesh Mahal archway with warm chandeliers, glowing candles at the bottom,
 * floating golden particles, exact invitation wording, and a gentle scroll-down indicator.
 */
export function HeroReveal({ isRevealed, onScrollDown }: HeroRevealProps) {
  return (
    <section
      id="hero-reveal"
      aria-label="Nikah Invitation Reveal"
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden bg-[#0A2E22] px-3 pt-0 pb-6 sm:px-6 sm:pb-8"
    >
      {/* Royal Palace Chamber Backdrop Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 50% 24%, rgba(243, 229, 171, 0.16) 0%, rgba(212, 175, 55, 0.08) 38%, rgba(6, 29, 21, 0.92) 85%, #051610 100%)",
        }}
      />

      {/* Subtle architectural palace arch vignette on outer chamber walls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#04120D] via-[#061D15]/70 to-transparent"
      />

      {/* Floating Golden Particles */}
      <GoldenParticles />

      {/* Hanging Warm Chandeliers at Top of Sheesh Mahal Chamber */}
      <div className="relative z-20 flex w-full max-w-3xl items-start justify-center pt-1">
        {/* Left secondary chandelier on tablet/desktop */}
        <div className="hidden sm:block mr-4 opacity-85">
          <RoyalChandelier size="sm" />
        </div>

        {/* Grand Central Chandelier */}
        <div>
          <RoyalChandelier size="lg" />
        </div>

        {/* Right secondary chandelier on tablet/desktop */}
        <div className="hidden sm:block ml-4 opacity-85">
          <RoyalChandelier size="sm" />
        </div>
      </div>

      {/* Centerpiece Illuminated Sheesh Mahal Archway */}
      <div
        className={`relative z-20 -mt-7 sm:-mt-9 w-full transition-all duration-1000 ${
          isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <SheeshMahalArch>
          <div className="flex flex-col items-center text-center">
            {/* Ornamental Mughal Crest */}
            <div className="mb-3.5 flex items-center gap-2.5 text-[#D4AF37]">
              <span className="h-[1px] w-7 sm:w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F3E5AB]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
              </svg>
              <span className="h-[1px] w-7 sm:w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Required Header Line */}
            <p
              className={`max-w-[230px] sm:max-w-none font-display text-[10px] sm:text-xs md:text-sm font-medium leading-relaxed tracking-[0.18em] sm:tracking-[0.26em] uppercase text-[#F3E5AB] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] ${
                isRevealed ? "animate-hero-reveal" : ""
              }`}
              style={{ animationDelay: "150ms" }}
            >
              TOGETHER WITH THEIR FAMILIES
            </p>

            {/* Couple Names in Large Gold Script */}
            <h1
              className={`mt-4 sm:mt-5 font-script text-[2.45rem] leading-[1.12] sm:text-[3.65rem] md:text-[4.15rem] text-gold-foil drop-shadow-[0_4px_18px_rgba(212,175,55,0.32)] ${
                isRevealed ? "animate-hero-reveal" : ""
              }`}
              style={{ animationDelay: "350ms" }}
            >
              <span className="block">Nuaman Naseer</span>
              <span className="my-0.5 block text-2xl sm:text-4xl text-[#F3E5AB]">
                &amp;
              </span>
              <span className="block">Mahnoor Tahir</span>
            </h1>

            {/* Delicate Gold Divider */}
            <div
              className={`my-5 sm:my-6 flex items-center justify-center gap-2 ${
                isRevealed ? "animate-hero-reveal" : ""
              }`}
              style={{ animationDelay: "520ms" }}
            >
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-[#F3E5AB]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F3E5AB]" />
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#D4AF37] to-[#F3E5AB]" />
            </div>

            {/* Required Subtitle */}
            <p
              className={`font-serif italic text-lg sm:text-2xl tracking-wide text-[#F9F6F0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] ${
                isRevealed ? "animate-hero-reveal" : ""
              }`}
              style={{ animationDelay: "680ms" }}
            >
              invite you to celebrate their Nikah
            </p>

            {/* Subtle clean body accent */}
            <p
              className={`mt-3 font-sans text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#F3E5AB]/75 ${
                isRevealed ? "animate-hero-reveal" : ""
              }`}
              style={{ animationDelay: "820ms" }}
            >
              A Royal Union of Hearts
            </p>
          </div>
        </SheeshMahalArch>
      </div>

      {/* Bottom Illuminated Candles & Gentle Scroll-Down Indicator */}
      <div className="relative z-20 mt-4 flex w-full flex-col items-center">
        <CandleCluster />

        {/* Gentle Scroll-Down Indicator */}
        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Scroll down to read the invitation letter"
          className="animate-scroll-cue group mt-5 flex cursor-pointer flex-col items-center gap-1.5 rounded-full px-4 py-2 text-[#F3E5AB]/85 transition-colors hover:text-[#FFF8DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <span className="font-sans text-[10px] tracking-[0.28em] uppercase">
            Scroll
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
