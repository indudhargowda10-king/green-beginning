"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { FIRST_CHECKUPS_QUESTIONS } from "@/data/parents-guide";

export function CheckupQuestionsHelper() {
  const [selected, setSelected] = useState<string[]>(
    FIRST_CHECKUPS_QUESTIONS.map((q) => q.id)
  );
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chosenQuestions = FIRST_CHECKUPS_QUESTIONS.filter((q) =>
    selected.includes(q.id)
  ).map((q) => q.text);

  const handleCopy = async () => {
    if (chosenQuestions.length === 0) return;
    const text = [
      "Questions for our baby's check-up:",
      ...chosenQuestions.map((q, i) => `${i + 1}. ${q}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-editorial text-xl font-semibold text-forest">
          Questions you can ask
        </h3>
        <button
          type="button"
          onClick={handleCopy}
          disabled={chosenQuestions.length === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage-border bg-ivory px-4 text-xs font-semibold text-forest transition-colors hover:bg-sage-light disabled:opacity-50"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied ({chosenQuestions.length})</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy ({chosenQuestions.length})</span>
            </>
          )}
        </button>
      </div>

      <ul className="mt-4 space-y-2.5">
        {FIRST_CHECKUPS_QUESTIONS.map((q) => {
          const isChecked = selected.includes(q.id);
          return (
            <li key={q.id}>
              <label
                className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border p-3 text-sm leading-relaxed transition-colors ${
                  isChecked
                    ? "border-forest/30 bg-sage-light/55 text-forest"
                    : "border-sage-border/75 bg-ivory/45 text-ink hover:bg-ivory-warm/60"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(q.id)}
                  className="mt-1 h-4 w-4 shrink-0 rounded accent-forest"
                />
                <span>{q.text}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
