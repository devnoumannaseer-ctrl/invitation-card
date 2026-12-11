import React from "react";

interface ParticleConfig {
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  blur?: boolean;
}

const PARTICLES: ParticleConfig[] = [
  { left: "8%", bottom: "12%", size: 4, duration: "8.5s", delay: "0s", drift: "18px", opacity: 0.72 },
  { left: "15%", bottom: "28%", size: 3, duration: "10.2s", delay: "1.4s", drift: "-14px", opacity: 0.58 },
  { left: "22%", bottom: "8%", size: 6, duration: "11.5s", delay: "0.6s", drift: "22px", opacity: 0.5, blur: true },
  { left: "29%", bottom: "36%", size: 3.5, duration: "9.4s", delay: "2.3s", drift: "-18px", opacity: 0.75 },
  { left: "36%", bottom: "16%", size: 4.5, duration: "10.8s", delay: "0.9s", drift: "12px", opacity: 0.65 },
  { left: "44%", bottom: "24%", size: 3, duration: "8.2s", delay: "3.1s", drift: "-10px", opacity: 0.8 },
  { left: "52%", bottom: "10%", size: 5.5, duration: "12s", delay: "1.8s", drift: "16px", opacity: 0.45, blur: true },
  { left: "60%", bottom: "34%", size: 3.5, duration: "9.8s", delay: "0.4s", drift: "-20px", opacity: 0.74 },
  { left: "68%", bottom: "18%", size: 4, duration: "10.6s", delay: "2.7s", drift: "14px", opacity: 0.68 },
  { left: "75%", bottom: "40%", size: 3, duration: "8.9s", delay: "1.1s", drift: "-15px", opacity: 0.62 },
  { left: "82%", bottom: "14%", size: 5, duration: "11.2s", delay: "3.5s", drift: "20px", opacity: 0.52, blur: true },
  { left: "89%", bottom: "26%", size: 3.5, duration: "9.1s", delay: "0.7s", drift: "-12px", opacity: 0.78 },
  { left: "12%", bottom: "58%", size: 3, duration: "9.6s", delay: "2.1s", drift: "15px", opacity: 0.6 },
  { left: "38%", bottom: "62%", size: 4, duration: "10.4s", delay: "1.6s", drift: "-16px", opacity: 0.56 },
  { left: "64%", bottom: "55%", size: 3.5, duration: "8.8s", delay: "2.9s", drift: "12px", opacity: 0.7 },
  { left: "85%", bottom: "60%", size: 4.5, duration: "11.8s", delay: "0.3s", drift: "-18px", opacity: 0.62 },
  { left: "48%", bottom: "45%", size: 2.5, duration: "7.8s", delay: "1.2s", drift: "9px", opacity: 0.85 },
  { left: "72%", bottom: "70%", size: 3, duration: "9.5s", delay: "3.8s", drift: "-12px", opacity: 0.58 },
];

/**
 * Subtle floating golden particles drifting gently upward inside the Sheesh Mahal chamber.
 */
export function GoldenParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-float-particle absolute rounded-full"
          style={
            {
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                "radial-gradient(circle, #FFF8DC 0%, #F3E5AB 45%, #D4AF37 100%)",
              boxShadow: p.blur
                ? "0 0 12px 3px rgba(212, 175, 55, 0.55)"
                : "0 0 7px 1px rgba(243, 229, 171, 0.75)",
              filter: p.blur ? "blur(0.8px)" : undefined,
              "--p-duration": p.duration,
              "--p-delay": p.delay,
              "--p-drift": p.drift,
              "--p-opacity": p.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
