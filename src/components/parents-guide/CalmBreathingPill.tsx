"use client";

import { useEffect, useState } from "react";
import { Wind } from "lucide-react";

export function CalmBreathingPill() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "exhale">("inhale");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev === "inhale" ? "exhale" : "inhale"));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [active, reducedMotion]);

  return (
    <button
      type="button"
      onClick={() => {
        setActive((prev) => !prev);
        setPhase("inhale");
      }}
      aria-pressed={active}
      className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-sage-border bg-white/90 px-4 py-2 text-xs font-medium text-forest shadow-2xs transition-colors hover:bg-sage-light/70"
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full bg-sage-light text-forest transition-transform duration-[4000ms] ${
          active && !reducedMotion
            ? phase === "inhale"
              ? "scale-125 bg-sage text-white"
              : "scale-95"
            : ""
        }`}
        aria-hidden="true"
      >
        <Wind className="h-3 w-3" />
      </span>
      <span>
        {!active
          ? "Pause for one slow breath"
          : reducedMotion
            ? "Breathe in softly... breathe out slowly."
            : phase === "inhale"
              ? "Breathe in gently (4s)..."
              : "Let your shoulders drop (4s)..."}
      </span>
    </button>
  );
}
