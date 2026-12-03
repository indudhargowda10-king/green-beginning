"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import type {
  ParentGuideCategory,
  ParentGuideTopic,
} from "@/data/parents-guide";
import { AccessibleAccordion } from "@/components/AccessibleAccordion";

interface ParentsGuideClientProps {
  topics: ParentGuideTopic[];
  hasHospitalClinicalGuidance: boolean;
  hospitalClinicalName?: string;
  hospitalClinicalSections?: { heading: string; points: string[] }[];
}

const CATEGORIES: readonly ("All" | ParentGuideCategory)[] = [
  "All",
  "Mother’s Recovery & Wellbeing",
  "Breastfeeding & Feeding Support",
  "Preparing to Go Home",
  "Everyday Newborn Care",
  "Questions for Your Hospital Team",
];

export function ParentsGuideClient({
  topics,
  hasHospitalClinicalGuidance,
  hospitalClinicalName,
  hospitalClinicalSections = [],
}: ParentsGuideClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ParentGuideCategory
  >("All");

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((topic) => {
      const matchesCategory =
        selectedCategory === "All" || topic.category === selectedCategory;
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.checklist.some((line) => line.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [topics, query, selectedCategory]);

  const accordionItems = filteredTopics.map((topic) => ({
    id: topic.id,
    title: topic.title,
    meta: topic.category,
    content: (
      <div className="space-y-4">
        <p className="text-earth">{topic.summary}</p>
        <ul className="space-y-2.5">
          {topic.checklist.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {topic.hospitalNote && (
          <div className="rounded-xl border border-sage-border bg-sage-light/60 px-3.5 py-2.5 text-xs font-medium text-forest">
            Care Team Note: {topic.hospitalNote}
          </div>
        )}
        {topic.approvedBy && (
          <p className="text-xs text-muted">
            Editorial status: {topic.approvedBy}
            {topic.reviewedAt ? ` · ${topic.reviewedAt}` : ""}
          </p>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-8">
      {/* Searchable Reference Library */}
      <section
        aria-labelledby="searchable-library-heading"
        className="space-y-5"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Quick Lookup Library</span>
            </div>
            <h2
              id="searchable-library-heading"
              className="font-editorial mt-1.5 text-2xl font-semibold text-forest sm:text-3xl"
            >
              Browse & Search Everyday Guides
            </h2>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:p-6">
          <label
            htmlFor="parents-guide-search"
            className="block text-sm font-semibold text-forest"
          >
            Search parent & mother resources
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="parents-guide-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “breastfeeding”, “recovery”, “discharge” or “diaper”"
              className="min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory pl-11 pr-11 text-base text-forest placeholder:text-muted/70 focus:border-forest"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted hover:bg-ivory-warm hover:text-forest"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by topic category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "bg-forest text-ivory"
                      : "border border-sage-border bg-ivory text-forest hover:bg-sage-light"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results or Empty Search State */}
        {accordionItems.length > 0 ? (
          <AccessibleAccordion
            items={accordionItems}
            defaultOpenId={accordionItems[0]?.id ?? null}
          />
        ) : (
          <div className="rounded-3xl border border-sage-border bg-white p-8 text-center shadow-xs">
            <p className="font-editorial text-xl font-semibold text-forest">
              No matching topics found
            </p>
            <p className="mt-2 text-sm text-earth">
              We couldn’t find any published parent guide entries matching “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-dark"
            >
              Show all topics
            </button>
          </div>
        )}
      </section>

      {/* Medical Credibility & Hospital-Approved Clinical Guidance Slot */}
      <section
        aria-labelledby="hospital-guidance-heading"
        className="rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-light text-forest">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-sage">
              Clinical Integrity & Medical Review
            </span>
            <h2
              id="hospital-guidance-heading"
              className="font-editorial mt-1 text-2xl font-semibold text-forest"
            >
              Hospital-Approved Clinical Guidance
            </h2>
            {hasHospitalClinicalGuidance && hospitalClinicalSections.length > 0 ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm font-medium text-forest">
                  Formally reviewed and approved by: {hospitalClinicalName}
                </p>
                {hospitalClinicalSections.map((sec) => (
                  <div
                    key={sec.heading}
                    className="rounded-2xl border border-sage-border bg-ivory/60 p-4"
                  >
                    <h3 className="font-semibold text-forest">{sec.heading}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-earth">
                      {sec.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-earth">
                <p>
                  This space is reserved strictly for medical and clinical
                  instructions formally reviewed and signed off by qualified
                  paediatricians, obstetricians and participating hospital teams.
                </p>
                <p className="font-medium text-forest">
                  Our medical standard: Unapproved clinical drafts or unverified
                  medical claims are never published here. Always follow the
                  personal discharge guidance given by your doctor and hospital
                  care team.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
