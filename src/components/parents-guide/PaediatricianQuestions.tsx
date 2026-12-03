"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Plus, Stethoscope, Trash2 } from "lucide-react";
import { PAEDIATRICIAN_QUESTIONS } from "@/data/parents-guide";

const SAVED_Q_KEY = "gb-paediatrician-selected-v1";
const CUSTOM_Q_KEY = "gb-paediatrician-custom-v1";

export function PaediatricianQuestions() {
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
      const savedIds = window.localStorage.getItem(SAVED_Q_KEY);
      if (savedIds) {
        const parsed = JSON.parse(savedIds) as unknown;
        if (Array.isArray(parsed)) {
          setSelectedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
      const savedCustom = window.localStorage.getItem(CUSTOM_Q_KEY);
      if (savedCustom) {
        const parsedCustom = JSON.parse(savedCustom) as unknown;
        if (Array.isArray(parsedCustom)) {
          setCustomQuestions(
            parsedCustom.filter((v): v is string => typeof v === "string")
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const toggleQuestion = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((q) => q !== id)
      : [...selectedIds, id];
    setSelectedIds(next);
    try {
      window.localStorage.setItem(SAVED_Q_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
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
      // Ignore storage errors
    }
  };

  const removeCustom = (idx: number) => {
    const next = customQuestions.filter((_, i) => i !== idx);
    setCustomQuestions(next);
    try {
      window.localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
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
      // Clipboard API unavailable
    }
  };

  return (
    <section
      aria-labelledby="paediatrician-questions-heading"
      className="rounded-[2rem] border border-sage-border bg-ivory-warm/75 p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
            <Stethoscope className="h-4 w-4 text-sage" aria-hidden="true" />
            <span>Visit Companion</span>
          </div>
          <h2
            id="paediatrician-questions-heading"
            className="font-editorial mt-2 text-2xl font-semibold text-forest sm:text-3xl"
          >
            Questions to Take to Your Paediatrician
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-earth sm:text-base">
            Select the questions you want to ask at discharge or your next
            check-up, add your own notes, and copy them straight to your phone.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={selectedQuestionsList.length === 0}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:opacity-50"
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

      {/* Curated Questions Grid */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        {PAEDIATRICIAN_QUESTIONS.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <label
              key={item.id}
              className={`flex min-h-[64px] cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                isSelected
                  ? "border-forest bg-white shadow-2xs"
                  : "border-sage-border/80 bg-white/70 hover:bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleQuestion(item.id)}
                className="mt-1 h-5 w-5 shrink-0 rounded accent-forest"
              />
              <div>
                <span className="inline-block rounded-full bg-sage-light px-2.5 py-0.5 text-[11px] font-semibold text-forest">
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

      {/* Add Custom Question */}
      <div className="mt-6 rounded-2xl border border-sage-border bg-white p-4 sm:p-5">
        <form onSubmit={handleAddCustom} className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="custom-paed-question" className="sr-only">
            Add your own question for your doctor
          </label>
          <input
            id="custom-paed-question"
            type="text"
            value={draftQuestion}
            onChange={(e) => setDraftQuestion(e.target.value)}
            placeholder="Add your own question for the paediatrician or nurse..."
            className="min-h-[48px] flex-1 rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest placeholder:text-muted/70"
          />
          <button
            type="submit"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border border-forest bg-ivory px-5 py-2.5 text-sm font-semibold text-forest hover:bg-sage-light"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Question</span>
          </button>
        </form>

        {customQuestions.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-sage-border/60 pt-4">
            {customQuestions.map((q, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl bg-sage-light/50 px-3.5 py-2.5 text-sm text-forest"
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
    </section>
  );
}
