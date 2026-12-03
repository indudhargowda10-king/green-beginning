"use client";

import { useState } from "react";
import { withBasePath } from "@/lib/config";

interface NappeeLogoProps {
  size?: "sm" | "md" | "lg";
  showAttribution?: boolean;
  attributionTone?: "dark" | "light";
  logoPath?: string;
}

const SIZE_CLASSES = {
  sm: "h-11 w-11",
  md: "h-14 w-14",
  lg: "h-24 w-24",
};

/**
 * Displays the original Nappee logo preserving its exact artwork, colours and
 * square proportions. If the logo asset is missing or fails to load, falls back
 * gracefully to text attribution "Powered by Nappee Mysuru".
 */
export function NappeeLogo({
  size = "md",
  showAttribution = true,
  attributionTone = "dark",
  logoPath = withBasePath("/images/nappee-logo.jpg"),
}: NappeeLogoProps) {
  const [hasError, setHasError] = useState(false);

  const textClass =
    attributionTone === "light" ? "text-ivory/95" : "text-forest";
  const subTextClass =
    attributionTone === "light" ? "text-sage-light/80" : "text-earth";

  if (hasError || !logoPath) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl border border-sage-border/70 bg-white/90 px-3.5 py-2 shadow-xs">
        <span className="text-sm font-semibold tracking-wide text-forest">
          Powered by Nappee Mysuru
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`${SIZE_CLASSES[size]} shrink-0 overflow-hidden rounded-2xl border border-sage-border/70 bg-white p-1 shadow-xs`}
      >
        <img
          src={logoPath}
          alt="Nappee Mysuru logo"
          className="h-full w-full object-contain"
          onError={() => setHasError(true)}
        />
      </div>
      {showAttribution && (
        <div className="leading-tight">
          <p className={`text-xs font-medium uppercase tracking-wider ${subTextClass}`}>
            Initiative Partner
          </p>
          <p className={`text-sm font-semibold ${textClass}`}>
            Powered by Nappee Mysuru
          </p>
        </div>
      )}
    </div>
  );
}
