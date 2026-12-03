"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, Check, ListChecks, RotateCcw, Sparkles } from "lucide-react";
import {
  EARLY_MILESTONES,
  INTERACTIVE_PARENT_CHECKLIST,
} from "@/data/parents-guide";

const CHECKLIST_STORAGE_KEY = "gb-parents-guide-checklist-v1";
const GROUPS = ["Going Home", "Mother’s Comfort", "Baby’s First Week"] as const;

export function MilestonesAndChecklist() {
  const [activeStageId, setActiveStageId] = useState<string>(
    EARLY_MILESTONES[0].id
  );
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore storage read issues in private browsing modes
    }
  }, []);

  const persistChecked = (next: string[]) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  };

  const toggleChecklistItem = (id: string) => {
    const exists = checkedIds.includes(id);
    const next = exists
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    persistChecked(next);
  };

  const activeStage =
    EARLY_MILESTONES.find((s) => s.id === activeStageId) ?? EARLY_MILESTONES[0];

  const totalCount = INTERACTIVE_PARENT_CHECKLIST.length;
  const completedCount = checkedIds.filter((id) =>
    INTERACTIVE_PARENT_CHECKLIST.some((item) => item.id === id)
  ).length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Gentle Early Milestone Tracker */}
      <section
        aria-labelledby="milestones-heading"
        className="rounded-[2rem] border border-sage-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-6"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
          <CalendarHeart className="h-4 w-4" aria-hidden="true" />
          <span>Gentle Early Moments</span>
        </div>
        <h2
          id="milestones-heading"
          className="font-editorial mt-2 text-2xl font-semibold text-forest sm:text-3xl"
        >
          First-Month Milestone Companion
        </h2>
        <p className="mt-1.5 text-sm text-earth">
          Every baby unfolds at their own pace. Use this gentle guide to savour
          emotional milestones and stay prepared—never as a rigid scoreboard.
        </p>

        {/* Stage Switcher */}
        <div
          role="tablist"
          aria-label="Early parenting stages"
          className="mt-5 flex flex-wrap gap-2"
        >
          {EARLY_MILESTONES.map((stage, idx) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStageId(stage.id)}
                className={`min-h-[42px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-forest text-ivory"
                    : "border border-sage-border bg-ivory text-forest hover:bg-sage-light"
                }`}
              >
                Stage {idx + 1}: {stage.timeframe.split(" · ")[0]}
              </button>
            );
          })}
        </div>

        {/* Active Stage Card */}
        <div className="mt-5 space-y-5 rounded-3xl border border-sage-border/70 bg-ivory/70 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sage">
              {activeStage.timeframe}
            </p>
            <h3 className="font-editorial mt-1 text-xl font-semibold text-forest">
              {activeStage.title}
            </h3>
            <p className="mt-1.5 text-sm italic text-earth">
              {activeStage.emotionalNote}
            </p>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest">
              <Sparkles className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span>Moments to Notice & Cherish</span>
            </p>
            <ul className="space-y-2 text-sm text-ink">
              {activeStage.momentsToNotice.map((moment, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  <span>{moment}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-sage-border/60 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-forest">
              Practical Focus
            </p>
            <ul className="space-y-2 text-sm text-earth">
              {activeStage.practicalFocus.map((focus, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive First-Week Checklist */}
      <section
        aria-labelledby="interactive-checklist-heading"
        className="rounded-[2rem] border border-sage-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              <span>One-Handed Phone Checklist</span>
            </div>
            <h2
              id="interactive-checklist-heading"
              className="font-editorial mt-2 text-2xl font-semibold text-forest sm:text-3xl"
            >
              Going-Home & Comfort Readiness
            </h2>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => persistChecked([])}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-sage-border bg-ivory px-3.5 text-xs font-semibold text-forest hover:bg-ivory-warm"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <p className="mt-1.5 text-sm text-earth">
          Tap items as you prepare—your progress stays privately on this device.
        </p>

        {/* Progress Bar */}
        <div className="mt-4 rounded-2xl bg-ivory p-3.5">
          <div className="flex items-center justify-between text-xs font-semibold text-forest">
            <span>
              {completedCount} of {totalCount} ready
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sage-light">
            <div
              className="h-full rounded-full bg-forest transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Grouped Checkboxes */}
        <div className="mt-5 space-y-5">
          {GROUPS.map((group) => {
            const items = INTERACTIVE_PARENT_CHECKLIST.filter(
              (item) => item.group === group
            );
            return (
              <div key={group} className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                  {group}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => {
                    const checked = checkedIds.includes(item.id);
                    return (
                      <li key={item.id}>
                        <label
                          className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                            checked
                              ? "border-forest/30 bg-sage-light/65 text-forest"
                              : "border-sage-border/75 bg-ivory/45 text-ink hover:bg-ivory-warm/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChecklistItem(item.id)}
                            className="mt-0.5 h-5 w-5 shrink-0 rounded accent-forest"
                          />
                          <span className={checked ? "line-through opacity-80" : ""}>
                            {item.label}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
