"use client";

import React, { useEffect, useRef, useState } from "react";
import { ClosingDuaSection } from "./ClosingDuaSection";
import { CountdownSection } from "./CountdownSection";
import { CoverGate, GatePhase } from "./CoverGate";
import { HeroReveal } from "./HeroReveal";
import { InvitationLetter } from "./InvitationLetter";
import { NikahCeremonySection } from "./NikahCeremonySection";
import { RsvpSection } from "./RsvpSection";

/**
 * Coordinates the royal Nikah invitation experience:
 * - Section 1: Full-screen Mughal Cover Gate with 3D door-opening animation
 * - Section 2: Illuminated Sheesh Mahal Hero Reveal behind the doors
 * - Section 3: The Invitation Letter on textured ivory marble
 * - Section 5: Nikah Ceremony Details in an emerald & gold Mughal archway window
 * - Section 6: Written in the Stars astrolabe countdown timer
 * - Section 7: Interactive RSVP Card on ivory marble
 * - Section 8: Closing Sunnah Nikah Dua & night courtyard panorama
 */
export function NikahExperience() {
  const [phase, setPhase] = useState<GatePhase>("closed");
  const [isFadingOut, setIsFadingOut] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Lock page scroll until the royal doors have opened
  useEffect(() => {
    if (phase !== "opened") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const handleOpenDoors = () => {
    if (phase !== "closed") return;
    clearTimers();
    setPhase("opening");
    setIsFadingOut(false);

    // Begin fading the door overlay gently after doors swing wide open
    const fadeTimer = window.setTimeout(() => {
      setIsFadingOut(true);
    }, 1250);

    // Complete transition and unlock scrolling
    const doneTimer = window.setTimeout(() => {
      setPhase("opened");
      setIsFadingOut(false);
    }, 1850);

    timersRef.current.push(fadeTimer, doneTimer);
  };

  const handleReplayGate = () => {
    clearTimers();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsFadingOut(false);
    setPhase("closed");
  };

  const handleScrollDown = () => {
    const target = document.getElementById("invitation-letter");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isHeroRevealed = phase !== "closed";

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden bg-[#0A2E22]">
      {/* Section 1: Full-screen Mughal Double Doors Cover Gate */}
      <CoverGate
        phase={phase}
        isFadingOut={isFadingOut}
        onOpen={handleOpenDoors}
      />

      {/* Section 2: Illuminated Sheesh Mahal Hero Reveal */}
      <HeroReveal
        isRevealed={isHeroRevealed}
        onScrollDown={handleScrollDown}
      />

      {/* Section 3: The Invitation Letter on Textured Ivory Marble */}
      <InvitationLetter canAutoOpen={phase === "opened"} />

      {/* Section 5: Nikah Ceremony Details on Textured Ivory Marble */}
      <NikahCeremonySection />

      {/* Section 6: Astrolabe Countdown Timer */}
      <CountdownSection />

      {/* Section 7: RSVP Card */}
      <RsvpSection />

      {/* Section 8: Closing Sunnah Nikah Dua & Night Courtyard */}
      <ClosingDuaSection onReplayGate={handleReplayGate} />
    </main>
  );
}
