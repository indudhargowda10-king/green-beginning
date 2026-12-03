"use client";

import { useEffect, useState } from "react";
import {
  CalendarHeart,
  Check,
  Copy,
  ListChecks,
  Plus,
  RotateCcw,
  Sparkles,
  Sprout,
  Stethoscope,
  Trash2,
} from "lucide-react";
import {
  EARLY_MILESTONES,
  INTERACTIVE_PARENT_CHECKLIST,
  PAEDIATRICIAN_QUESTIONS,
} from "@/data/parents-guide";

type CompanionTab = "milestones" | "checklist" | "questions";

const CHECKLIST_STORAGE_KEY = "gb-parents-guide-checklist-v1";
const SAVED_Q_KEY = "gb-paediatrician-selected-v1";
const CUSTOM_Q_KEY = "gb-paediatrician-custom-v1";
const GROUPS = ["Going Home", "Mother’s Comfort", "Baby’s First Week"] as const;

export function ParentCompanionHub() {
  const [activeTab, setActiveTab] = useState<CompanionTab>("milestones");

  // Milestones state
  const [activeStageId, setActiveStageId] = useState<string>(
    EARLY_MILESTONES[0].id
  );

  // Checklist state
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  // Paediatrician questions state
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "pq-feeding-cues",
    "pq-umbilical-bath",
    "pq-warning-signs",
  ]);
  const [customQuestions, setCustomQuestions] = useState<string[]>([]);
  const [draftQuestion, setDraftQuestion] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const savedChk = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (savedChk) {
        const parsed = JSON.parse(savedChk) as unknown;
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
      const savedQ = window.localStorage.getItem(SAVED_Q_KEY);
      if (savedQ) {
        const parsedQ = JSON.parse(savedQ) as unknown;
        if (Array.isArray(parsedQ)) {
          setSelectedIds(parsedQ.filter((v): v is string => typeof v === "string"));
        }
      }
      const savedCustom = window.localStorage.getItem(CUSTOM_Q_KEY);
      if (savedCustom) {
        const parsedC = JSON.parse(savedCustom) as unknown;
        if (Array.isArray(parsedC)) {
          setCustomQuestions(
            parsedC.filter((v): v is string => typeof v === "string")
          );
        }
      }
    } catch {
      // Ignore storage read issues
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
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    persistChecked(next);
  };

  const toggleQuestion = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((q) => q !== id)
      : [...selectedIds, id];
    setSelectedIds(next);
    try {
      window.localStorage.setItem(SAVED_Q_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftQuestion.trim();
    if (!trimmed) return;
    const next = [...customQuestions, trimmed];
    setCustomQuestions(next);
    setDraftQuestion("");
    try {
      window.localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  };

  const removeCustom = (idx: number) => {
    const next = customQuestions.filter((_, i) => i !== idx);
    setCustomQuestions(next);
    try {
      window.localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  };

  const selectedQuestionsList = [
    ...PAEDIATRICIAN_QUESTIONS.filter((q) => selectedIds.includes(q.id)).map(
      (q) => q.question
    ),
    ...customQuestions,
  ];

  const handleCopy = async () => {
    if (selectedQuestionsList.length === 0) return;
    const text = [
      "Questions for Our Paediatrician / Hospital Visit:",
      ...selectedQuestionsList.map((q, i) => `${i + 1}. ${q}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const activeStage =
    EARLY_MILESTONES.find((s) => s.id === activeStageId) ?? EARLY_MILESTONES[0];

  const totalCount = INTERACTIVE_PARENT_CHECKLIST.length;
  const completedCount = checkedIds.filter((id) =>
    INTERACTIVE_PARENT_CHECKLIST.some((item) => item.id === id)
  ).length;
  const ringCircumference = 2 * Math.PI * 22;
  const ringOffset =
    ringCircumference - (completedCount / totalCount) * ringCircumference;

  return (
    <section
      aria-labelledby="companion-hub-heading"
      className="rounded-[2rem] border border-sage-border bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-sage-border/60 pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-sage">
            Interactive Parent Companion
          </span>
          <h2
            id="companion-hub-heading"
            className="font-editorial mt-1.5 text-3xl font-semibold text-forest sm:text-4xl"
          >
            Your First Month, One Step at a Time
          </h2>
        </div>

        {/* Clean 3-Tab Segmented Control */}
        <div
          role="tablist"
          aria-label="Interactive parent tools"
          className="grid grid-cols-1 gap-2 rounded-2xl border border-sage-border bg-ivory p-1.5 sm:grid-cols-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "milestones"}
            onClick={() => setActiveTab("milestones")}
            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === "milestones"
                ? "bg-forest text-ivory shadow-xs"
                : "text-earth hover:bg-white hover:text-forest"
            }`}
          >
            <CalendarHeart className="h-4 w-4" aria-hidden="true" />
            <span>Moments & Milestones</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "checklist"}
            onClick={() => setActiveTab("checklist")}
            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === "checklist"
                ? "bg-forest text-ivory shadow-xs"
                : "text-earth hover:bg-white hover:text-forest"
            }`}
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            <span>
              Checklist ({completedCount}/{totalCount})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "questions"}
            onClick={() => setActiveTab("questions")}
            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === "questions"
                ? "bg-forest text-ivory shadow-xs"
                : "text-earth hover:bg-white hover:text-forest"
            }`}
          >
            <Stethoscope className="h-4 w-4" aria-hidden="true" />
            <span>Ask Paediatrician</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Gentle First-Month Milestones */}
      {activeTab === "milestones" && (
        <div className="mt-7 space-y-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {EARLY_MILESTONES.map((stage, idx) => {
              const active = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`flex min-h-[76px] items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-forest bg-sage-light/70 shadow-2xs"
                      : "border-sage-border/80 bg-ivory/60 hover:bg-ivory-warm"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                      active
                        ? "bg-forest text-ivory"
                        : "bg-white text-forest border border-sage-border"
                    }`}
                  >
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-sage">
                      Stage {idx + 1} · {stage.timeframe.split(" · ")[0]}
                    </span>
                    <span className="font-editorial block text-base font-semibold text-forest">
                      {stage.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 rounded-3xl border border-sage-border/80 bg-ivory/55 p-6 md:grid-cols-12 sm:p-8">
            <div className="space-y-2 md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                {activeStage.timeframe}
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-forest">
                {activeStage.title}
              </h3>
              <p className="text-sm italic leading-relaxed text-earth">
                “{activeStage.emotionalNote}”
              </p>
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest">
                <Sparkles className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>Moments to Savour</span>
              </p>
              <ul className="space-y-2.5 text-sm leading-relaxed text-ink">
                {activeStage.momentsToNotice.map((moment, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                    <span>{moment}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                Gentle Focus
              </p>
              <ul className="space-y-2.5 text-sm leading-relaxed text-earth">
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
        </div>
      )}

      {/* Tab 2: Interactive Going-Home & Comfort Checklist */}
      {activeTab === "checklist" && (
        <div className="mt-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ivory p-5">
            <div className="flex items-center gap-4">
              <svg
                viewBox="0 0 56 56"
                className="h-14 w-14 shrink-0 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="#E6EFE7"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="#1B3B2B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <div>
                <p className="font-editorial text-xl font-semibold text-forest">
                  {completedCount} of {totalCount} ready
                </p>
                <p className="text-xs text-earth">
                  Saved privately on this phone—tap items as you prepare.
                </p>
              </div>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => persistChecked([])}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage-border bg-white px-4 text-xs font-semibold text-forest hover:bg-ivory-warm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GROUPS.map((group) => {
              const items = INTERACTIVE_PARENT_CHECKLIST.filter(
                (item) => item.group === group
              );
              return (
                <div key={group} className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                    {group}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((item) => {
                      const checked = checkedIds.includes(item.id);
                      return (
                        <li key={item.id}>
                          <label
                            className={`flex min-h-[54px] cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-sm transition-colors ${
                              checked
                                ? "border-forest/30 bg-sage-light/65 text-forest"
                                : "border-sage-border/80 bg-ivory/50 text-ink hover:bg-ivory-warm/70"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(item.id)}
                              className="mt-0.5 h-5 w-5 shrink-0 rounded accent-forest"
                            />
                            <span
                              className={checked ? "line-through opacity-75" : ""}
                            >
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
        </div>
      )}

      {/* Tab 3: Paediatrician Visit Question Companion */}
      {activeTab === "questions" && (
        <div className="mt-7 space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-ivory p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-earth">
              Tick the questions you want to bring to your next paediatric or
              postnatal check-up, then copy them cleanly to your phone.
            </p>
            <button
              type="button"
              onClick={handleCopy}
              disabled={selectedQuestionsList.length === 0}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied ({selectedQuestionsList.length})</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Selected ({selectedQuestionsList.length})</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PAEDIATRICIAN_QUESTIONS.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex min-h-[64px] cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    isSelected
                      ? "border-forest bg-sage-light/45"
                      : "border-sage-border/80 bg-ivory/40 hover:bg-ivory-warm/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleQuestion(item.id)}
                    className="mt-1 h-5 w-5 shrink-0 rounded accent-forest"
                  />
                  <div>
                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-forest border border-sage-border/70">
                      {item.topic}
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {item.question}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          <form
            onSubmit={handleAddCustom}
            className="flex flex-col gap-3 rounded-2xl border border-sage-border bg-ivory/60 p-4 sm:flex-row"
          >
            <label htmlFor="custom-paed-question" className="sr-only">
              Add your own question
            </label>
            <input
              id="custom-paed-question"
              type="text"
              value={draftQuestion}
              onChange={(e) => setDraftQuestion(e.target.value)}
              placeholder="Write your own question for your doctor or nurse..."
              className="min-h-[46px] flex-1 rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest placeholder:text-muted/70"
            />
            <button
              type="submit"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border border-forest bg-white px-5 text-sm font-semibold text-forest hover:bg-sage-light"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>

          {customQuestions.length > 0 && (
            <ul className="space-y-2">
              {customQuestions.map((q, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-sage-light/50 px-4 py-3 text-sm text-forest"
                >
                  <span>{q}</span>
                  <button
                    type="button"
                    onClick={() => removeCustom(idx)}
                    aria-label="Remove custom question"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-earth hover:bg-white hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
