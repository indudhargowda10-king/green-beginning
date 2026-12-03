import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import {
  getPublishedParentTopics,
  HOSPITAL_APPROVED_CLINICAL_GUIDANCE,
} from "@/data/parents-guide";
import { buildPageMetadata } from "@/lib/metadata";
import { ParentsGuideClient } from "@/components/ParentsGuideClient";

export const metadata = buildPageMetadata({
  title: "Parents Guide",
  description:
    "Searchable checklists for preparing to go home, everyday newborn care, and questions to ask your hospital team.",
  path: "/parents-guide",
});

export default function ParentsGuidePage() {
  const publishedTopics = getPublishedParentTopics();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="mt-5 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>New Parent Resource</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Parents Guide
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Practical, searchable checklists for preparing to go home, settling
          into everyday newborn routines, and knowing what to ask your hospital
          care team.
        </p>
      </header>

      <div className="mt-8">
        <ParentsGuideClient
          topics={publishedTopics}
          hasHospitalClinicalGuidance={
            HOSPITAL_APPROVED_CLINICAL_GUIDANCE.published
          }
          hospitalClinicalName={
            HOSPITAL_APPROVED_CLINICAL_GUIDANCE.hospitalName
          }
          hospitalClinicalSections={
            HOSPITAL_APPROVED_CLINICAL_GUIDANCE.sections
          }
        />
      </div>
    </div>
  );
}
