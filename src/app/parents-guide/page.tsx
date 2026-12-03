import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ShieldCheck, Sprout } from "lucide-react";
import {
  getPublishedParentTopics,
  HOSPITAL_APPROVED_CLINICAL_GUIDANCE,
} from "@/data/parents-guide";
import { withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { CalmBreathingPill } from "@/components/parents-guide/CalmBreathingPill";
import { VisualCareGallery } from "@/components/parents-guide/VisualCareGallery";
import { ParentCompanionHub } from "@/components/parents-guide/ParentCompanionHub";
import { ParentsGuideClient } from "@/components/ParentsGuideClient";

export const metadata = buildPageMetadata({
  title: "Parents Guide — Welcome Home, Mama",
  description:
    "A serene, mother-centric companion for postpartum recovery, emotional wellbeing, feeding comfort, newborn bonding, interactive checklists and your Green Baby Passport.",
  path: "/parents-guide",
});

export default function ParentsGuidePage() {
  const publishedTopics = getPublishedParentTopics();

  return (
    <div className="bg-ivory pb-20">
      {/* Chapter 1: Emotional Sanctuary Welcome Hero */}
      <section className="relative overflow-hidden border-b border-sage-border/60 bg-gradient-to-b from-ivory-warm/90 via-ivory to-ivory pt-8 pb-14 sm:pt-12 sm:pb-20">
        {/* Subtle decorative botanical backdrop */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 text-sage/10 sm:h-[420px] sm:w-[420px]"
        >
          <path
            d="M200 380 C200 260 220 140 310 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M215 260 C160 230 135 185 160 145 C195 155 215 205 215 260 Z"
            fill="currentColor"
          />
          <path
            d="M242 180 C295 160 330 185 320 220 C290 230 255 210 242 180 Z"
            fill="currentColor"
          />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <CalmBreathingPill />
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Warm Welcome Message */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-forest">
                <Sprout className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>A Green Beginning Companion</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
                Welcome home, Mama &amp; Little One.
              </h1>

              <p className="max-w-lg text-lg leading-relaxed text-earth sm:text-xl">
                You just welcomed a brand-new life into the world. Take a slow
                breath—this quiet space is designed to reassure your heart,
                support your recovery and celebrate every early moment together.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <a
                  href="#mother-care"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark sm:text-base"
                >
                  <span>Begin Gently</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/passport"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm sm:text-base"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Baby’s Tree Passport</span>
                </Link>
              </div>
            </div>

            {/* Layered Editorial Mother & Newborn Photography */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-sage-border bg-white shadow-lg">
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                  <Image
                    src={withBasePath("/images/mother-newborn-hero.jpg")}
                    alt="Smiling new mother gently cradling her sleeping newborn wrapped in a cream cotton swaddle in soft morning light"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Floating Editorial Living Tribute Badge */}
              <Link
                href="/passport"
                className="mt-4 flex items-center gap-3.5 rounded-2xl border border-sage-border bg-white/95 p-3.5 shadow-md backdrop-blur-sm transition-transform hover:-translate-y-0.5 sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-xs"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-sage-border">
                  <Image
                    src={withBasePath("/images/mother-baby-bonding.jpg")}
                    alt="Newborn tiny fingers resting on mother's finger"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sage">
                    Green Beginning Tribute
                  </p>
                  <p className="font-editorial text-sm font-semibold text-forest">
                    A living tree planted in your baby’s honour →
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Chapters with Generous Breathing Room */}
      <div className="mx-auto mt-14 max-w-6xl space-y-16 px-4 sm:mt-20 sm:space-y-20 sm:px-6 lg:px-8">
        {/* Chapter 2: Four Visual Story Cards + Focused Drawer */}
        <VisualCareGallery />

        {/* Chapter 3: Unified 3-Tab Interactive Parent Companion */}
        <ParentCompanionHub />

        {/* Chapter 4: Living Tribute Connection (Service, Never an Ad) */}
        <section
          aria-labelledby="green-beginning-bond-heading"
          className="overflow-hidden rounded-[2.25rem] bg-forest text-ivory shadow-md"
        >
          <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-ivory/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-light">
                <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Our Shared Promise</span>
              </span>
              <h2
                id="green-beginning-bond-heading"
                className="font-editorial text-3xl font-semibold !text-ivory sm:text-4xl"
              >
                Two Lives Growing Together
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-ivory/85">
                Just as your little one puts down quiet roots in your arms, a
                native sapling is planted in their honour—growing alongside your
                child as a calm promise for the world they will inherit.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href="/passport"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Open Green Baby Passport</span>
                </Link>
                <Link
                  href="/tree-journey"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ivory/35 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
                >
                  <span>View Plantation Stories</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ivory/20">
                <Image
                  src={withBasePath("/images/hero-sapling.jpg")}
                  alt="Hands gently cupping dark soil around a newly planted sapling in morning sunlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 5: Compact Topic Search & Medical Integrity */}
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
