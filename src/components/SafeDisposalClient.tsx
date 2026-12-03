"use client";

import { useState } from "react";
import { Home, Hospital, ShieldCheck } from "lucide-react";
import {
  DISPOSAL_ENVIRONMENTAL_NOTE,
  SAFE_DISPOSAL_GUIDES,
  type DisposalContext,
  type DisposalStep,
} from "@/data/safe-disposal";
import { PreviewNotice } from "@/components/PreviewNotice";

function StepIllustration({ type }: { type: DisposalStep["illustrationType"] }) {
  if (type === "fold") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="64" height="64" rx="18" fill="#E6EFE7" />
        <path
          d="M24 34 C24 26 56 26 56 34 L52 52 C50 56 30 56 28 52 Z"
          fill="#FFFFFF"
          stroke="#1B3B2B"
          strokeWidth="2.5"
        />
        <path
          d="M32 32 Q40 42 48 32"
          fill="none"
          stroke="#6A8D72"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "seal") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="64" height="64" rx="18" fill="#E6EFE7" />
        <rect
          x="22"
          y="28"
          width="36"
          height="26"
          rx="12"
          fill="#FFFFFF"
          stroke="#1B3B2B"
          strokeWidth="2.5"
        />
        <path
          d="M26 41 L54 41"
          stroke="#6A8D72"
          strokeWidth="3"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "bin") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="64" height="64" rx="18" fill="#E6EFE7" />
        <path
          d="M26 28 L54 28 L51 58 C51 60 49 61 47 61 L33 61 C31 61 29 60 29 58 Z"
          fill="#FFFFFF"
          stroke="#1B3B2B"
          strokeWidth="2.5"
        />
        <path
          d="M22 26 L58 26 M34 26 L36 21 L44 21 L46 26"
          stroke="#1B3B2B"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0" aria-hidden="true">
      <rect x="8" y="8" width="64" height="64" rx="18" fill="#E6EFE7" />
      <path
        d="M40 20 C48 31 53 38 53 45 C53 52 47 58 40 58 C33 58 27 52 27 45 C27 38 32 31 40 20 Z"
        fill="#FFFFFF"
        stroke="#1B3B2B"
        strokeWidth="2.5"
      />
      <circle cx="36" cy="46" r="3" fill="#6A8D72" />
    </svg>
  );
}

export function SafeDisposalClient() {
  const [activeTab, setActiveTab] = useState<DisposalContext>("home");
  const guide = SAFE_DISPOSAL_GUIDES[activeTab];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) => (prev === "home" ? "hospital" : "home"));
    }
  };

  return (
    <div className="space-y-6">
      {/* Accessible Tab Switcher */}
      <div
        role="tablist"
        aria-label="Disposal setting"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-sage-border bg-white p-1.5 shadow-xs sm:inline-grid sm:w-auto"
      >
        {(["home", "hospital"] as const).map((ctx) => {
          const isSelected = activeTab === ctx;
          const Icon = ctx === "home" ? Home : Hospital;
          return (
            <button
              key={ctx}
              id={`tab-${ctx}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${ctx}`}
              onClick={() => setActiveTab(ctx)}
              onKeyDown={handleKeyDown}
              className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors sm:text-base ${
                isSelected
                  ? "bg-forest text-ivory shadow-xs"
                  : "text-earth hover:bg-ivory-warm hover:text-forest"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{SAFE_DISPOSAL_GUIDES[ctx].tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <section
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="space-y-6"
      >
        <div className="rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-forest sm:text-3xl">
                {guide.heading}
              </h2>
              <p className="mt-1.5 text-sm text-earth sm:text-base">
                {guide.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950">
              {guide.reviewStatus === "reviewed"
                ? "Reviewed Protocol"
                : "Editable Template · Awaiting Local Review"}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {guide.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="flex items-start gap-4 rounded-2xl border border-sage-border/70 bg-ivory/60 p-4 sm:p-5"
              >
                <StepIllustration type={step.illustrationType} />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sage">
                    Step 0{step.stepNumber}
                  </span>
                  <h3 className="font-editorial mt-0.5 text-lg font-semibold text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-earth">
                    {step.instruction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <PreviewNotice
          title="Local Rules & Review Status"
          description={guide.localRulesNote}
          tone={guide.reviewStatus === "reviewed" ? "sage" : "amber"}
        />

        <div className="flex items-start gap-3 rounded-2xl border border-sage-border bg-ivory-warm/70 px-4 py-4 text-sm text-earth">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-forest"
            aria-hidden="true"
          />
          <p>{DISPOSAL_ENVIRONMENTAL_NOTE}</p>
        </div>
      </section>
    </div>
  );
}
