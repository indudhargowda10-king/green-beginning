import Link from "next/link";
import { ArrowLeft, ArrowRight, Baby, Check, Hospital } from "lucide-react";
import {
  DIAPER_CARE_CARDS,
  DIAPER_CARE_FAQS,
  HOSPITAL_DIAPER_CARE_SLOT,
} from "@/data/baby-care";
import { buildPageMetadata } from "@/lib/metadata";
import { AccessibleAccordion } from "@/components/AccessibleAccordion";

export const metadata = buildPageMetadata({
  title: "Baby & Diaper Care",
  description:
    "Scannable essentials for diaper changes, gentle hygiene, choosing the right fit, and helpful FAQs for new parents.",
  path: "/baby-care",
});

export default function BabyCarePage() {
  const faqItems = DIAPER_CARE_FAQS.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="mt-5 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
          <Baby className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Everyday Care</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Baby & Diaper Care
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Short, scannable guidance for gentle newborn hygiene, changing
          essentials and checking for a comfortable fit.
        </p>
      </header>

      {/* Scannable Care Cards */}
      <section
        aria-labelledby="diaper-essentials-heading"
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        <h2 id="diaper-essentials-heading" className="sr-only">
          Diaper care essentials
        </h2>
        {DIAPER_CARE_CARDS.map((card) => (
          <article
            key={card.id}
            className="flex flex-col rounded-3xl border border-sage-border bg-white p-6 shadow-xs"
          >
            <span className="inline-block w-fit rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
              {card.category}
            </span>
            <h3 className="font-editorial mt-3 text-2xl font-semibold text-forest">
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-earth">
              {card.summary}
            </p>
            <ul className="mt-4 space-y-2.5 border-t border-sage-border/50 pt-4 text-sm text-ink">
              {card.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Expandable FAQs */}
      <section aria-labelledby="care-faq-heading" className="mt-12">
        <h2
          id="care-faq-heading"
          className="font-editorial text-2xl font-semibold text-forest sm:text-3xl"
        >
          Frequently Asked Care Questions
        </h2>
        <p className="mt-2 text-sm text-earth sm:text-base">
          Tap any question below to expand calm, practical answers.
        </p>
        <div className="mt-5">
          <AccessibleAccordion
            items={faqItems}
            defaultOpenId={faqItems[0]?.id ?? null}
          />
        </div>
      </section>

      {/* Hospital-Approved Care Content Slot */}
      <section
        aria-labelledby="hospital-care-slot-heading"
        className="mt-10 rounded-3xl border border-sage-border bg-ivory-warm/80 p-6 sm:p-7"
      >
        <div className="flex items-start gap-3">
          <Hospital
            className="mt-1 h-6 w-6 shrink-0 text-forest"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2
              id="hospital-care-slot-heading"
              className="font-editorial text-xl font-semibold text-forest sm:text-2xl"
            >
              Hospital-Approved Skin & Care Notes
            </h2>
            <p className="text-sm leading-relaxed text-earth">
              {HOSPITAL_DIAPER_CARE_SLOT.note}
            </p>
          </div>
        </div>
      </section>

      {/* Cross-link to Safe Diaper Disposal */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-forest/20 bg-sage-light/65 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-forest">
            Next: Safe Diaper Disposal
          </h2>
          <p className="mt-1 text-sm text-earth">
            View step-by-step home and hospital disposal instructions.
          </p>
        </div>
        <Link
          href="/safe-disposal"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-dark"
        >
          <span>View Disposal Guide</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
