"use client";

import { useState } from "react";
import Image from "next/image";
import { Baby, CheckCircle2, Heart, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { MOTHER_CARE_PILLARS, type MotherCarePillar } from "@/data/parents-guide";
import { withBasePath } from "@/lib/config";

const PILLAR_ICONS: Record<MotherCarePillar["iconName"], typeof Heart> = {
  heart: Heart,
  sun: Sun,
  sparkles: Sparkles,
  baby: Baby,
};

export function MotherCarePillars() {
  const [activeId, setActiveId] = useState<string>(MOTHER_CARE_PILLARS[0].id);
  const activePillar =
    MOTHER_CARE_PILLARS.find((p) => p.id === activeId) ?? MOTHER_CARE_PILLARS[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.iconName];

  return (
    <section
      id="mother-care"
      aria-labelledby="mother-care-heading"
      className="rounded-[2rem] border border-sage-border bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Visual Storytelling Column */}
        <div className="space-y-4 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Caring for Mother & Baby</span>
          </span>
          <h2
            id="mother-care-heading"
            className="font-editorial text-3xl font-semibold text-forest sm:text-4xl"
          >
            Gentle Support for Body, Heart & Bond
          </h2>
          <p className="text-sm leading-relaxed text-earth sm:text-base">
            Every mother deserves as much tenderness as her newborn. Tap any
            pillar to explore calm, practical support for recovery, emotional
            wellbeing, feeding and bonding.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-sage-border bg-ivory-warm">
              <Image
                src={withBasePath("/images/mother-baby-bonding.jpg")}
                alt="Newborn baby's tiny fingers gently holding a mother's finger in warm morning light"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-sage-border bg-ivory-warm">
              <Image
                src={withBasePath("/images/postpartum-rest-corner.jpg")}
                alt="Sunlit home rest corner with warm herbal tea, soft organic cotton cloths and a green plant"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Pillars Column */}
        <div className="space-y-5 lg:col-span-7">
          <div
            role="tablist"
            aria-label="Mother and newborn care pillars"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {MOTHER_CARE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  id={`pillar-tab-${pillar.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  onClick={() => setActiveId(pillar.id)}
                  className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                    isSelected
                      ? "border-forest bg-forest text-ivory shadow-sm"
                      : "border-sage-border bg-ivory/70 text-forest hover:bg-sage-light/60"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? "bg-ivory/15 text-ivory" : "bg-sage-light text-forest"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Panel */}
          <div
            id={`pillar-panel-${activePillar.id}`}
            role="tabpanel"
            aria-labelledby={`pillar-tab-${activePillar.id}`}
            className="rounded-3xl border border-sage-border/80 bg-ivory/65 p-5 sm:p-7"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
              <ActiveIcon className="h-4 w-4" aria-hidden="true" />
              <span>{activePillar.badge}</span>
            </div>
            <h3 className="font-editorial mt-2 text-2xl font-semibold text-forest">
              {activePillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-earth sm:text-base">
              {activePillar.subtitle}
            </p>

            <blockquote className="mt-4 rounded-2xl border-l-4 border-forest bg-white px-4 py-3 text-sm font-medium italic text-forest shadow-2xs">
              “{activePillar.reassuranceLine}”
            </blockquote>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink">
              {activePillar.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-sage-border bg-sage-light/60 px-4 py-3 text-xs leading-relaxed text-forest">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{activePillar.careReminder}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
