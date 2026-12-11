"use client";

import { useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";

type AttendanceChoice = "accept" | "decline";

interface SavedRsvp {
  guestName: string;
  attendance: AttendanceChoice;
  guestCount: number;
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = "nuaman_mahnoor_nikah_rsvp_v1";

function RsvpFormContent() {
  const searchParams = useSearchParams();
  const urlGuest = searchParams.get("guest")?.trim() ?? "";

  const [guestName, setGuestName] = useState(urlGuest);
  const [attendance, setAttendance] = useState<AttendanceChoice>("accept");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRsvp, setSubmittedRsvp] = useState<SavedRsvp | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your name to confirm your RSVP.");
      return;
    }

    setErrorMsg(null);
    const record: SavedRsvp = {
      guestName: trimmedName,
      attendance,
      guestCount: attendance === "accept" ? guestCount : 0,
      note: note.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write issues
    }

    setSubmittedRsvp(record);
    setToastVisible(true);
    window.setTimeout(() => {
      setToastVisible(false);
    }, 5500);
  };

  const handleEdit = () => {
    setSubmittedRsvp(null);
    setToastVisible(false);
  };

  return (
    <>
      {/* Warm Confirmation Toast */}
      {toastVisible && submittedRsvp && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-[#D4AF37] bg-[#0A2E22] px-5 py-3.5 text-center text-[#F9F6F0] shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
        >
          <p className="font-display text-[11px] tracking-[0.18em] uppercase text-[#F3E5AB]">
            ✦ RSVP Confirmed ✦
          </p>
          <p className="mt-1 font-sans text-xs text-[#F9F6F0]/90">
            {submittedRsvp.attendance === "accept"
              ? `JazakAllah Khair, ${submittedRsvp.guestName}! We look forward to celebrating with you.`
              : `Thank you for letting us know, ${submittedRsvp.guestName}. You will be missed in our prayers.`}
          </p>
        </div>
      )}

      {submittedRsvp ? (
        /* Warm Submitted Confirmation View */
        <div className="mt-2 flex flex-col items-center rounded-xl border border-[#D4AF37]/50 bg-[#0A2E22]/[0.05] px-5 py-7 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37] bg-[#0A2E22] text-[#F3E5AB] shadow-md">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0A2E22]">
            {submittedRsvp.attendance === "accept"
              ? "We Can't Wait to Welcome You!"
              : "Thank You for Your Response"}
          </h3>

          <p className="mt-2 font-sans text-sm leading-relaxed text-[#1E1E1E]/85">
            {submittedRsvp.attendance === "accept" ? (
              <>
                Thank you,{" "}
                <strong className="font-semibold text-[#0A2E22]">
                  {submittedRsvp.guestName}
                </strong>
                . Your RSVP for the{" "}
                <strong className="font-semibold text-[#0A2E22]">
                  Nikah Ceremony
                </strong>{" "}
                ({submittedRsvp.guestCount}{" "}
                {submittedRsvp.guestCount === 1 ? "Guest" : "Guests"}) has been
                warmly noted.
              </>
            ) : (
              <>
                Thank you,{" "}
                <strong className="font-semibold text-[#0A2E22]">
                  {submittedRsvp.guestName}
                </strong>
                . We will keep you in our thoughts and prayers on our Nikah day.
              </>
            )}
          </p>

          {submittedRsvp.note && (
            <p className="mt-4 max-w-md rounded-lg border border-[#D4AF37]/35 bg-[#FFFDF7] px-4 py-3 font-serif italic text-base text-[#1E1E1E]/80">
              &ldquo;{submittedRsvp.note}&rdquo;
            </p>
          )}

          <button
            type="button"
            onClick={handleEdit}
            className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-[#0A2E22]/30 bg-transparent px-5 font-display text-[10px] tracking-[0.18em] uppercase text-[#0A2E22] transition-colors hover:border-[#D4AF37] hover:bg-[#0A2E22]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            Update RSVP
          </button>
        </div>
      ) : (
        /* Interactive RSVP Form */
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Guest Name Input */}
          <div>
            <label
              htmlFor="rsvp-guest-name"
              className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#0A2E22]"
            >
              Guest Name
            </label>
            <input
              id="rsvp-guest-name"
              type="text"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Enter your full name"
              className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/55 bg-white/85 px-4 py-3 font-sans text-sm text-[#1E1E1E] placeholder:text-[#1E1E1E]/40 transition-colors focus:border-[#0A2E22] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
            {errorMsg && (
              <p role="alert" className="mt-1.5 font-sans text-xs text-red-700">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Attendance Toggle for Nikah Ceremony */}
          <div>
            <span className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#0A2E22]">
              Nikah Ceremony Attendance
            </span>
            <div
              role="radiogroup"
              aria-label="Nikah Ceremony attendance"
              className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={attendance === "accept"}
                onClick={() => setAttendance("accept")}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-center font-sans text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  attendance === "accept"
                    ? "border-[#0A2E22] bg-[#0A2E22] text-[#F3E5AB] shadow-[0_6px_18px_rgba(10,46,34,0.22)]"
                    : "border-[#D4AF37]/55 bg-white/75 text-[#1E1E1E]/80 hover:border-[#D4AF37]"
                }`}
              >
                ✦ Yes, Joyfully Accepts
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={attendance === "decline"}
                onClick={() => setAttendance("decline")}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-center font-sans text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  attendance === "decline"
                    ? "border-[#0A2E22] bg-[#0A2E22] text-[#F3E5AB] shadow-[0_6px_18px_rgba(10,46,34,0.22)]"
                    : "border-[#D4AF37]/55 bg-white/75 text-[#1E1E1E]/80 hover:border-[#D4AF37]"
                }`}
              >
                Regretfully Declines
              </button>
            </div>
          </div>

          {/* Number of Guests Selector */}
          <div
            className={`transition-opacity duration-300 ${
              attendance === "decline"
                ? "opacity-45 pointer-events-none"
                : "opacity-100"
            }`}
          >
            <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/55 bg-white/80 px-4 py-2.5">
              <div>
                <span className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#0A2E22]">
                  Number of Guests
                </span>
                <span className="font-sans text-xs text-[#1E1E1E]/65">
                  Attending the Nikah Ceremony
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease number of guests"
                  onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                  disabled={attendance === "decline" || guestCount <= 1}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#F9F6F0] font-sans text-base font-semibold text-[#0A2E22] transition-colors hover:bg-[#D4AF37]/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span className="min-w-[2.2rem] text-center font-serif text-xl font-semibold text-[#0A2E22]">
                  {guestCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase number of guests"
                  onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                  disabled={attendance === "decline" || guestCount >= 10}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#F9F6F0] font-sans text-base font-semibold text-[#0A2E22] transition-colors hover:bg-[#D4AF37]/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Optional Note or Dua Textarea */}
          <div>
            <label
              htmlFor="rsvp-note"
              className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#0A2E22]"
            >
              Leave a Note or Dua for Nuaman &amp; Mahnoor{" "}
              <span className="lowercase tracking-normal text-[#1E1E1E]/50">
                (optional)
              </span>
            </label>
            <textarea
              id="rsvp-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share your heartfelt wishes or a special dua..."
              className="mt-1.5 w-full resize-none rounded-xl border border-[#D4AF37]/55 bg-white/85 px-4 py-3 font-sans text-sm text-[#1E1E1E] placeholder:text-[#1E1E1E]/40 transition-colors focus:border-[#0A2E22] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          {/* Gold Confirm RSVP Button */}
          <button
            type="submit"
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full border border-[#B8860B] bg-gradient-to-r from-[#C59B27] via-[#E5C665] to-[#B8860B] px-6 font-display text-xs font-semibold tracking-[0.22em] uppercase text-[#0A2E22] shadow-[0_10px_28px_rgba(212,175,55,0.35)] transition-all duration-300 hover:brightness-105 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A2E22]"
          >
            Confirm RSVP
          </button>
        </form>
      )}
    </>
  );
}

/**
 * Section 7 (RSVP Card):
 * Ivory marble (#F9F6F0) background with an ornate emerald-and-gold frame,
 * auto-filled ?guest= input, Nikah Ceremony attendance toggle, guest count selector,
 * optional Dua/Note textarea, and gold "Confirm RSVP" button with warm confirmation toast.
 */
export function RsvpSection() {
  return (
    <section
      id="rsvp-section"
      aria-label="RSVP Card"
      className="ivory-marble-surface relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 text-[#1E1E1E]"
    >
      {/* Top royal gold architectural transition line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#0A2E22] via-[#D4AF37] to-[#0A2E22]"
      />

      <div className="relative z-10 mx-auto w-full max-w-xl">
        {/* Ornate Emerald-and-Gold Frame */}
        <div className="relative rounded-2xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#0E3D2D] via-[#0A2E22] to-[#061D15] p-3 sm:p-5 shadow-[0_28px_70px_rgba(10,46,34,0.26),0_0_36px_rgba(212,175,55,0.16)]">
          {/* Corner Mughal Filigree Diamonds */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-3 w-3 rotate-45 border border-[#F3E5AB]/70 bg-[#D4AF37]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 h-3 w-3 rotate-45 border border-[#F3E5AB]/70 bg-[#D4AF37]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 rotate-45 border border-[#F3E5AB]/70 bg-[#D4AF37]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 rotate-45 border border-[#F3E5AB]/70 bg-[#D4AF37]/30"
          />

          {/* Inner Cream Ivory Card */}
          <div className="cream-parchment relative rounded-xl border border-[#D4AF37]/65 px-5 py-8 sm:px-9 sm:py-10">
            <div className="flex flex-col items-center text-center">
              <h2 className="font-display text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#9A7418]">
                KINDLY REPLY —{" "}
                <span className="mt-1.5 block font-serif text-3xl sm:text-4xl font-semibold normal-case tracking-normal text-[#0A2E22]">
                  Will You Be There?
                </span>
              </h2>
              <p className="mt-2 font-sans text-xs sm:text-sm text-[#1E1E1E]/70">
                Please kindly respond by{" "}
                <span className="font-medium text-[#0A2E22]">
                  December 25, 2026
                </span>
              </p>

              {/* Ornamental Gold Divider */}
              <div className="my-5 flex items-center gap-3">
                <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
                <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>
            </div>

            <Suspense fallback={<div className="py-12 text-center text-sm text-[#1E1E1E]/60">Loading RSVP form...</div>}>
              <RsvpFormContent />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
