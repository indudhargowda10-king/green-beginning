"use client";

import { useEffect, useRef, useState } from "react";
import { Baby, Sprout, Camera } from "lucide-react";

const JOURNEY_STEPS = [
  {
    step: 1,
    title: "Baby Welcomed",
    description:
      "At a participating hospital, families receive a welcome card and private Green Baby Passport access code.",
    icon: Baby,
  },
  {
    step: 2,
    title: "Tree Planted",
    description:
      "A native sapling is planted in a dedicated community green zone in honour of the new life.",
    icon: Sprout,
  },
  {
    step: 3,
    title: "Growth Updates Shared",
    description:
      "As the sapling takes root, verified care notes and seasonal photos are added to your baby’s private passport.",
    icon: Camera,
  },
];

export function SeedToSaplingJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(media.matches);
      if (media.matches) {
        setProgress(1);
      }
    };
    updatePreference();
    media.addEventListener("change", updatePreference);

    if (media.matches) {
      return () => media.removeEventListener("change", updatePreference);
    }

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight || 800;
        // Maps section scroll from entering lower viewport to mid-viewport
        const raw = (viewportH * 0.85 - rect.top) / (rect.height * 0.75);
        const clamped = Math.max(0.12, Math.min(1, raw));
        setProgress(clamped);
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      media.removeEventListener("change", updatePreference);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const effectiveProgress = reducedMotion ? 1 : progress;
  const activeStep =
    effectiveProgress < 0.4 ? 1 : effectiveProgress < 0.75 ? 2 : 3;

  // Derived SVG transform values
  const stemHeight = Math.round(effectiveProgress * 92);
  const leafScale = Math.max(0.2, Math.min(1, (effectiveProgress - 0.25) / 0.65));
  const crownScale = Math.max(0, Math.min(1, (effectiveProgress - 0.55) / 0.45));

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="border-y border-sage-border/70 bg-ivory-warm/65 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
            Three Simple Steps
          </span>
          <h2
            id="journey-heading"
            className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
          >
            Your Baby’s Green Journey
          </h2>
          <p className="mt-3 text-base font-medium text-earth sm:text-lg">
            Celebrate a birth. Grow a tree. Protect a future.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Scroll-linked Botanical Seed-to-Sapling Illustration */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-sage-border bg-ivory p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-medium text-earth">
                <span>
                  Stage {activeStep} of 3
                </span>
                <span className="rounded-full bg-sage-light px-2.5 py-0.5 font-semibold text-forest">
                  {activeStep === 1
                    ? "Seedling Promise"
                    : activeStep === 2
                      ? "Taking Root"
                      : "Thriving Sapling"}
                </span>
              </div>

              <div className="mt-4 flex justify-center">
                <svg
                  viewBox="0 0 240 210"
                  className="h-52 w-full max-w-[240px]"
                  role="img"
                  aria-label="Illustration of a seed sprouting into a young leafy sapling"
                >
                  {/* Warm Sun Glow */}
                  <circle
                    cx="188"
                    cy="42"
                    r={18 + effectiveProgress * 6}
                    fill="#F2DFB4"
                    opacity={0.35 + effectiveProgress * 0.45}
                  />
                  {/* Soil Mound */}
                  <path
                    d="M24 176 Q120 152 216 176 L216 196 L24 196 Z"
                    fill="#D7C7B2"
                  />
                  <path
                    d="M44 176 Q120 160 196 176 Z"
                    fill="#9D8368"
                    opacity="0.55"
                  />

                  {/* Subtle Roots */}
                  <path
                    d={`M120 170 Q114 ${175 + effectiveProgress * 12} 102 ${
                      182 + effectiveProgress * 8
                    }`}
                    stroke="#7D644B"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M120 170 Q128 ${176 + effectiveProgress * 11} 140 ${
                      184 + effectiveProgress * 7
                    }`}
                    stroke="#7D644B"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* Seed */}
                  <ellipse
                    cx="120"
                    cy="168"
                    rx="11"
                    ry="7"
                    fill="#5F4B38"
                  />

                  {/* Growing Stem */}
                  <line
                    x1="120"
                    y1="166"
                    x2="120"
                    y2={166 - stemHeight}
                    stroke="#1B3B2B"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Lower Cotyledon Leaves */}
                  <g
                    transform={`translate(120, ${
                      166 - Math.min(stemHeight, 52)
                    }) scale(${leafScale})`}
                  >
                    <path
                      d="M0 0 C-18 -14 -34 -6 -28 6 C-22 14 -6 10 0 0 Z"
                      fill="#7A9A80"
                    />
                    <path
                      d="M0 0 C18 -14 34 -6 28 6 C22 14 6 10 0 0 Z"
                      fill="#5A7E62"
                    />
                  </g>

                  {/* Upper Sapling Crown */}
                  <g
                    transform={`translate(120, ${
                      166 - stemHeight
                    }) scale(${crownScale})`}
                    opacity={crownScale}
                  >
                    <path
                      d="M0 4 C-22 -12 -38 2 -24 14 C-14 20 -4 14 0 4 Z"
                      fill="#2B533E"
                    />
                    <path
                      d="M0 4 C22 -12 38 2 24 14 C14 20 4 14 0 4 Z"
                      fill="#1B3B2B"
                    />
                    <path
                      d="M0 0 C-10 -26 10 -26 0 0 Z"
                      fill="#4B7455"
                    />
                  </g>
                </svg>
              </div>

              {/* Interactive stage preview buttons for tap / keyboard */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {[1, 2, 3].map((stageNum) => (
                  <button
                    key={stageNum}
                    type="button"
                    onClick={() => {
                      setReducedMotion(false);
                      setProgress(
                        stageNum === 1 ? 0.2 : stageNum === 2 ? 0.58 : 1
                      );
                    }}
                    className={`min-h-[36px] rounded-full px-3 text-xs font-semibold transition-colors ${
                      activeStep === stageNum
                        ? "bg-forest text-ivory"
                        : "bg-sage-light/70 text-forest hover:bg-sage-light"
                    }`}
                  >
                    Step {stageNum}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Illustrated Steps */}
          <div className="space-y-4 lg:col-span-7">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              const isHighlighted = activeStep >= item.step;
              return (
                <div
                  key={item.step}
                  className={`flex items-start gap-4 rounded-3xl border p-5 transition-colors sm:p-6 ${
                    isHighlighted
                      ? "border-forest/30 bg-white shadow-sm"
                      : "border-sage-border/70 bg-white/75"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      isHighlighted
                        ? "bg-forest text-ivory"
                        : "bg-sage-light text-forest"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-sage">
                        Step 0{item.step}
                      </span>
                    </div>
                    <h3 className="font-editorial mt-0.5 text-xl font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-earth sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
