"use client";

import React from "react";
import { MedallionSeal, MughalDoorPanel } from "./MughalPatterns";

export type GatePhase = "closed" | "opening" | "opened";

interface CoverGateProps {
  phase: GatePhase;
  isFadingOut: boolean;
  onOpen: () => void;
}

/**
 * Section 1 (Cover Gate):
 * Full-screen ornate emerald green and gold Mughal double doors with intricate
 * floral patterns, a glowing circular gold medallion ("Tap to Open"), and a
 * 3D door-opening animation accompanied by a warm golden light transition.
 */
export function CoverGate({ phase, isFadingOut, onOpen }: CoverGateProps) {
  if (phase === "opened") {
    return null;
  }

  const isOpening = phase === "opening";

  return (
    <section
      aria-label="Royal Mughal Entrance Doors"
      className={`fixed inset-0 z-50 h-dvh w-full overflow-hidden transition-opacity duration-600 ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      } ${isFadingOut ? "opacity-0" : "opacity-100"}`}
    >
      {/* Warm golden light flood emerging from behind the opening doors */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isOpening ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 246, 206, 0.92) 0%, rgba(212, 175, 55, 0.58) 38%, rgba(10, 46, 34, 0.15) 75%, transparent 100%)",
        }}
      />

      {/* Expanding golden light burst ring on tap */}
      {isOpening && (
        <div
          aria-hidden="true"
          className="animate-golden-burst pointer-events-none absolute left-1/2 top-1/2 z-30 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,250,224,0.95) 0%, rgba(243,229,171,0.65) 35%, rgba(212,175,55,0.22) 65%, transparent 100%)",
          }}
        />
      )}

      {/* 3D Door Stage */}
      <div className="door-stage relative flex h-full w-full">
        {/* Left Mughal Door */}
        <div
          className={`door-leaf door-leaf-left relative h-full w-1/2 shadow-[8px_0_32px_rgba(0,0,0,0.75)] ${
            isOpening ? "is-open" : ""
          }`}
        >
          <MughalDoorPanel side="left" />
        </div>

        {/* Right Mughal Door */}
        <div
          className={`door-leaf door-leaf-right relative h-full w-1/2 shadow-[-8px_0_32px_rgba(0,0,0,0.75)] ${
            isOpening ? "is-open" : ""
          }`}
        >
          <MughalDoorPanel side="right" />
        </div>

        {/* Subtle golden light seam down the center between the closed doors */}
        <div
          aria-hidden="true"
          className={`animate-seam-glow pointer-events-none absolute left-1/2 top-0 z-20 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F3E5AB] to-transparent transition-opacity duration-500 ${
            isOpening ? "opacity-0" : "opacity-80"
          }`}
        />

        {/* Top ceremonial header inside an ornate emerald velvet pill */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-6 sm:top-9 z-20 flex flex-col items-center px-4 text-center transition-all duration-700 ${
            isOpening ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
          }`}
        >
          <div className="rounded-full border border-[#D4AF37]/45 bg-[#061D15]/92 px-6 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-sm">
            <p className="font-display text-[11px] sm:text-xs tracking-[0.22em] text-[#F3E5AB]">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
            <p className="mt-0.5 font-serif italic text-xs sm:text-sm tracking-wider text-[#F9F6F0]/90">
              Royal Nikah Invitation
            </p>
          </div>
        </div>

        {/* Centered Glowing Circular Gold Medallion ("Tap to Open") */}
        <div className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
          <MedallionSeal onOpen={onOpen} isOpening={isOpening} />
        </div>

        {/* Bottom subtle hint */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-7 sm:bottom-10 z-20 flex justify-center px-4 transition-all duration-700 ${
            isOpening ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
        >
          <span className="rounded-full border border-[#D4AF37]/35 bg-[#061D15]/75 px-4 py-1.5 font-sans text-[11px] tracking-[0.2em] uppercase text-[#F3E5AB]/85 backdrop-blur-sm">
            Touch the Royal Seal
          </span>
        </div>
      </div>
    </section>
  );
}
