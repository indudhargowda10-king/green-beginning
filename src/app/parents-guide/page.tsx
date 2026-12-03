import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  HeartHandshake,
  MessageCircleHeart,
  MoonStar,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import {
  getPublishedParentTopics,
  HOSPITAL_APPROVED_CLINICAL_GUIDANCE,
  QUICK_COMFORT_TIPS,
} from "@/data/parents-guide";
import { withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { MotherCarePillars } from "@/components/parents-guide/MotherCarePillars";
import { MilestonesAndChecklist } from "@/components/parents-guide/MilestonesAndChecklist";
import { PaediatricianQuestions } from "@/components/parents-guide/PaediatricianQuestions";
import { ParentsGuideClient } from "@/components/ParentsGuideClient";

export const metadata = buildPageMetadata({
  title: "Parents Guide — Welcome, Mama",
  description:
    "A warm, mother-centric companion for postpartum recovery, emotional wellbeing, breastfeeding comfort, newborn bonding, interactive checklists and your Green Baby Passport.",
  path: "/parents-guide",
});

const QUICK_TIP_ICONS = [Droplets, MoonStar, HeartHandshake, MessageCircleHeart];

export default function ParentsGuidePage() {
  const publishedTopics = getPublishedParentTopics();

  return (
    <div className="bg-ivory pb-16">
      {/* 1. Emotional Mother & Newborn Welcome Hero */}
      <section className="border-b border-sage-border/70 bg-gradient-to-b from-ivory-warm/80 to-ivory pt-8 pb-14 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Reassuring Editorial Welcome Copy */}
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest shadow-2xs">
                <Sprout className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>Green Beginning · Parents Guide</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl">
                Welcome to Motherhood, Little One & You.
              </h1>

              <p className="text-lg leading-relaxed text-earth sm:text-xl">
                Take a slow, gentle breath. You have just welcomed a new life
                into the world—and just like the sapling planted in your baby’s
                honour, this new beginning unfolds softly, one day at a time.
              </p>

              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Created as a comforting companion for new mothers and families,
                this guide brings together maternal recovery support, bonding
                moments, ready-to-tick checklists and questions for your
                paediatrician.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#mother-care"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark sm:text-base"
                >
                  <span>Explore Mother & Baby Care</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/passport"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm sm:text-base"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Open Green Baby Passport</span>
                </Link>
              </div>
            </div>

            {/* Warm Mother & Newborn Editorial Photography */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-sage-border bg-white shadow-md">
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                  <Image
                    src={withBasePath("/images/mother-newborn-hero.jpg")}
                    alt="A smiling new mother gently cradling her sleeping newborn wrapped in a cream cotton swaddle beside morning light"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-sage-border/70 bg-white px-5 py-3.5 text-xs text-earth sm:text-sm">
                  <span className="font-medium text-forest">
                    You are doing wonderfully—rest, bond and take each hour gently.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <div className="mx-auto mt-10 max-w-6xl space-y-12 px-4 sm:mt-14 sm:space-y-16 sm:px-6 lg:px-8">
        {/* 2. Quick-Reference Comfort Highlights */}
        <section aria-labelledby="comfort-highlights-heading">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-sage">
              At-a-Glance Reassurance
            </span>
            <h2
              id="comfort-highlights-heading"
              className="font-editorial mt-1.5 text-2xl font-semibold text-forest sm:text-3xl"
            >
              Four Gentle Reminders for Today
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_COMFORT_TIPS.map((tip, idx) => {
              const Icon = QUICK_TIP_ICONS[idx % QUICK_TIP_ICONS.length];
              return (
                <div
                  key={tip.title}
                  className="rounded-3xl border border-sage-border bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sage-light text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial mt-3.5 text-lg font-semibold text-forest">
                    {tip.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-earth">
                    {tip.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Mother-Centric Care & Bonding Pillars */}
        <MotherCarePillars />

        {/* 4. First-Month Milestone Companion & Interactive Checklist */}
        <MilestonesAndChecklist />

        {/* 5. Interactive Paediatrician Question Builder */}
        <PaediatricianQuestions />

        {/* 6. Green Beginning Identity Bridge (Service to Parents, Not an Ad) */}
        <section
          aria-labelledby="green-beginning-bond-heading"
          className="overflow-hidden rounded-[2rem] bg-forest text-ivory shadow-sm"
        >
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-ivory/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-light">
                <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Your Baby’s Living Tribute</span>
              </span>
              <h2
                id="green-beginning-bond-heading"
                className="font-editorial text-3xl font-semibold !text-ivory sm:text-4xl"
              >
                Growing Roots Together
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
                As part of Green Beginning, a tree is planted in your newborn’s
                honour at a participating hospital—a quiet promise for the world
                your child will grow up in. Whenever you are ready, visit your
                private Green Baby Passport or follow our community planting
                updates.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href="/passport"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Check Baby’s Tree Passport</span>
                </Link>
                <Link
                  href="/tree-journey"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ivory/35 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
                >
                  <span>Explore Tree Plantations</span>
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

        {/* 7. Searchable Accordion Library & 8. Medical Credibility Block */}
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
