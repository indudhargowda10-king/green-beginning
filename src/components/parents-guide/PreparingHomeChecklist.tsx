"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PREPARING_HOME_CHECKLIST } from "@/data/parents-guide";

const STORAGE_KEY = "gb-preparing-home-v1";

export function PreparingHomeChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const persist = (next: string[]) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggle = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    persist(next);
  };

  const total = PREPARING_HOME_CHECKLIST.reduce(
    (sum, group) => sum + group.items.length,
    0
  );
  const doneCount = checkedIds.filter((id) =>
    PREPARING_HOME_CHECKLIST.some((g) => g.items.some((i) => i.id === id))
  ).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-forest">
        <span>
          {doneCount} of {total} ready (saved on this device only)
        </span>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={() => persist([])}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-sage-border bg-white px-3 text-xs font-semibold text-forest hover:bg-ivory-warm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PREPARING_HOME_CHECKLIST.map((group) => (
          <div
            key={group.id}
            className="rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:p-6"
          >
            <h3 className="font-editorial text-xl font-semibold text-forest">
              {group.heading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <label
                      className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border p-3 text-sm leading-relaxed transition-colors ${
                        checked
                          ? "border-forest/30 bg-sage-light/65 text-forest"
                          : "border-sage-border/75 bg-ivory/45 text-ink hover:bg-ivory-warm/70"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(item.id)}
                        className="mt-1 h-4 w-4 shrink-0 rounded accent-forest"
                      />
                      <span className={checked ? "line-through opacity-75" : ""}>
                        {item.text}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
