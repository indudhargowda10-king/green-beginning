"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  title: string;
  meta?: string;
  content: React.ReactNode;
}

interface AccessibleAccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string | null;
}

export function AccessibleAccordion({
  items,
  defaultOpenId = null,
}: AccessibleAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `accordion-btn-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-sage-border/80 bg-white shadow-xs transition-colors"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-ivory-warm/50"
              >
                <div className="space-y-1">
                  {item.meta && (
                    <span className="inline-block rounded-full bg-sage-light px-2.5 py-0.5 text-xs font-medium text-forest">
                      {item.meta}
                    </span>
                  )}
                  <span className="block text-base font-semibold text-forest sm:text-lg">
                    {item.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-forest transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-sage-border/50 bg-ivory/40 px-5 py-4 text-sm leading-relaxed text-earth sm:text-base"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
