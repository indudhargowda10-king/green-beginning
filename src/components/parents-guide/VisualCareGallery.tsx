"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Baby,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { MOTHER_CARE_PILLARS, type MotherCarePillar } from "@/data/parents-guide";
import { withBasePath } from "@/lib/config";

const PILLAR_ICONS: Record<MotherCarePillar["iconName"], typeof Heart> = {
  heart: Heart,
  sun: Sun,
  sparkles: Sparkles,
  baby: Baby,
};

function EmotionalSunArtwork() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F7EFE2] via-[#F2EDE1] to-[#E3ECE3] p-6">
      <svg
        viewBox="0 0 180 140"
        className="h-full w-full max-w-[160px]"
        role="img"
        aria-label="Warm sunrise and gentle leaf illustration"
      >
        <circle cx="90" cy="68" r="34" fill="#F0D9AC" opacity="0.7" />
        <circle cx="90" cy="68" r="22" fill="#E6C280" opacity="0.85" />
        <path
          d="M20 112 Q90 88 160 112"
          fill="none"
          stroke="#6A8D72"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M90 102 C74 88 64 76 68 62 C82 64 90 78 90 102 Z"
          fill="#2B533E"
        />
        <path
          d="M90 102 C106 88 116 76 112 62 C98 64 90 78 90 102 Z"
          fill="#6A8D72"
        />
      </svg>
    </div>
  );
}

export function VisualCareGallery() {
  const [activePillar, setActivePillar] = useState<MotherCarePillar | null>(null);

  useEffect(() => {
    if (!activePillar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePillar(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePillar]);

  return (
    <section id="mother-care" aria-labelledby="mother-care-heading">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-sage">
            Caring for Mother & Baby
          </span>
          <h2
            id="mother-care-heading"
            className="font-editorial mt-1.5 text-3xl font-semibold text-forest sm:text-4xl"
          >
            Gentle Pillars for Your First Weeks
          </h2>
        </div>
        <p className="max-w-md text-sm text-earth">
          Tap any story card below for calm, scannable care reminders tailored
          for you and your newborn.
        </p>
      </div>

      {/* Swipeable Story Strip on Mobile · 4-Column Gallery on Desktop */}
      <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        {MOTHER_CARE_PILLARS.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.iconName];
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActivePillar(pillar)}
              className="group flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-sage-border bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-md sm:w-auto sm:max-w-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                {pillar.imageUrl ? (
                  <Image
                    src={withBasePath(pillar.imageUrl)}
                    alt={pillar.imageAlt || pillar.title}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <EmotionalSunArtwork />
                )}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-forest shadow-2xs backdrop-blur-xs">
                  <Icon className="h-3 w-3 text-sage" aria-hidden="true" />
                  <span>{pillar.badge}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-earth">
                    {pillar.shortLine}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-forest group-hover:underline">
                  <span>Open gentle guide</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Serene Detail Modal / Bottom Sheet */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-forest-dark/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setActivePillar(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pillar-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] border border-sage-border bg-ivory p-6 shadow-2xl sm:rounded-[2rem] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                  {activePillar.badge}
                </span>
                <h3
                  id="pillar-modal-title"
                  className="font-editorial mt-2 text-2xl font-semibold text-forest sm:text-3xl"
                >
                  {activePillar.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePillar(null)}
                aria-label="Close care guide"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sage-border bg-white text-forest hover:bg-ivory-warm"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-earth sm:text-base">
              {activePillar.subtitle}
            </p>

            <blockquote className="mt-4 rounded-2xl border-l-4 border-forest bg-white px-4 py-3 text-sm font-medium italic text-forest shadow-2xs">
              “{activePillar.reassuranceLine}”
            </blockquote>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
              {activePillar.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-2xl bg-white/80 p-3.5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-sage-border bg-sage-light/70 px-4 py-3.5 text-xs leading-relaxed text-forest">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{activePillar.careReminder}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
