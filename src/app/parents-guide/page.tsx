import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Heart,
  Moon,
  ShieldCheck,
  Sprout,
  Utensils,
} from "lucide-react";
import {
  CLINICAL_REVIEW_REFERENCES,
  ESSENTIAL_NEWBORN_CARE_CARDS,
  FIRST_CHECKUPS_KEEP_TRACK,
  HOSPITAL_APPROVED_CLINICAL_GUIDANCE,
  MEDICAL_DISCLAIMER,
  PARENTS_GUIDE_SECTIONS,
  SEEK_MEDICAL_HELP_IMPORTANT,
  SEEK_MEDICAL_HELP_SIGNS,
  UNDERSTANDING_NEWBORN_CUES,
  UNDERSTANDING_NEWBORN_REMEMBER,
} from "@/data/parents-guide";
import { withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { PreparingHomeChecklist } from "@/components/parents-guide/PreparingHomeChecklist";
import { CheckupQuestionsHelper } from "@/components/parents-guide/CheckupQuestionsHelper";

export const metadata = buildPageMetadata({
  title: "Green Beginning Parents Guide",
  description:
    "A beautiful beginning deserves the best care. General newborn guidance for bringing baby home, understanding cues, essential care, check-ups and seeking urgent help.",
  path: "/parents-guide",
});

const CUE_ICONS = {
  utensils: Utensils,
  heart: Heart,
  moon: Moon,
};

export default function ParentsGuidePage() {
  return (
    <div className="bg-ivory pb-20">
      {/* PAGE OPENING — HERO SECTION */}
      <section className="border-b border-sage-border/70 bg-gradient-to-b from-ivory-warm/85 to-ivory pt-8 pb-14 sm:pt-12 sm:pb-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Uncluttered Welcome Copy */}
            <div className="space-y-5 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                <Sprout className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>Green Beginning Parents Guide</span>
              </p>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl">
                A beautiful beginning deserves the best care.
              </h1>

              <p className="text-base leading-relaxed text-earth sm:text-lg">
                Welcome to parenthood. Your baby’s arrival brings a world of new
                feelings, questions and precious first moments. You do not need
                to learn everything at once. Take one day at a time, trust your
                care team and enjoy this new journey together.
              </p>

              <div className="rounded-2xl border border-sage-border bg-white/90 px-4 py-3.5 text-sm leading-relaxed text-earth shadow-2xs">
                <p className="text-xs font-bold uppercase tracking-wider text-forest">
                  A Little Reassurance
                </p>
                <p className="mt-1">
                  Every baby is different. This guide offers simple general
                  information. Your paediatrician’s advice and your hospital’s
                  discharge instructions always come first.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <a
                  href="#preparing-home"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark sm:text-base"
                >
                  <span>Explore the Guide</span>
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

            {/* Warm Parent & Newborn Photograph */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-sage-border bg-white shadow-md">
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                  <Image
                    src={withBasePath("/images/mother-newborn-hero.jpg")}
                    alt="A smiling parent gently cradling their newborn baby in soft natural light"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Explore the guide — 5 Section Jump Links */}
          <nav
            aria-label="Explore the guide"
            className="mt-10 rounded-3xl border border-sage-border bg-white/95 p-4 shadow-2xs sm:p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-sage">
              Explore the guide
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {PARENTS_GUIDE_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex min-h-[48px] items-center gap-2.5 rounded-2xl border border-sage-border/75 bg-ivory/70 px-3.5 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest/40 hover:bg-sage-light/65"
                >
                  <span className="text-xs font-bold text-sage">
                    {sec.number}
                  </span>
                  <span className="leading-snug">{sec.title}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* FIVE FOCUSED SECTIONS */}
      <div className="mx-auto mt-14 max-w-6xl space-y-16 px-4 sm:mt-16 sm:space-y-20 sm:px-6 lg:px-8">
        {/* 01. Preparing to Bring Baby Home */}
        <section
          id="preparing-home"
          aria-labelledby="preparing-home-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                Section 01
              </span>
              <h2
                id="preparing-home-heading"
                className="font-editorial text-3xl font-semibold text-forest sm:text-4xl"
              >
                01. Preparing to Bring Baby Home
              </h2>
              <p className="text-base leading-relaxed text-earth">
                Coming home with your baby is a special moment. A few simple
                preparations can help your family feel more comfortable and
                ready.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs">
                <Image
                  src={withBasePath("/images/postpartum-rest-corner.jpg")}
                  alt="Calm sunlit home space prepared for resting with a newborn"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <PreparingHomeChecklist />
        </section>

        {/* 02. Understanding Your Newborn */}
        <section
          id="understanding-newborn"
          aria-labelledby="understanding-newborn-heading"
          className="scroll-mt-24 rounded-[2rem] border border-sage-border bg-white p-6 shadow-xs sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-sage-border bg-ivory-warm">
                <Image
                  src={withBasePath("/images/mother-baby-bonding.jpg")}
                  alt="Newborn baby's tiny hand gently holding a parent's finger in soft light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sage">
                  Section 02
                </span>
                <h2
                  id="understanding-newborn-heading"
                  className="font-editorial mt-1 text-3xl font-semibold text-forest sm:text-4xl"
                >
                  02. Understanding Your Newborn
                </h2>
                <p className="mt-2 text-base leading-relaxed text-earth">
                  Newborns communicate through small cues. With time, you will
                  become more familiar with your baby’s signals.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-forest">
                  Your baby may be telling you…
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {UNDERSTANDING_NEWBORN_CUES.map((cue) => {
                    const Icon = CUE_ICONS[cue.iconName];
                    return (
                      <div
                        key={cue.id}
                        className="rounded-2xl border border-sage-border/80 bg-ivory/70 p-4"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-light text-forest">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h4 className="font-editorial mt-3 text-lg font-semibold text-forest">
                          {cue.label}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-earth">
                          {cue.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-sage-border bg-ivory-warm/75 p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-forest">
                  Remember
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink">
                  {UNDERSTANDING_NEWBORN_REMEMBER.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03. Essential Newborn Care */}
        <section
          id="essential-care"
          aria-labelledby="essential-care-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-sage">
              Section 03
            </span>
            <h2
              id="essential-care-heading"
              className="font-editorial mt-1 text-3xl font-semibold text-forest sm:text-4xl"
            >
              03. Essential Newborn Care
            </h2>
            <p className="mt-2 text-base leading-relaxed text-earth">
              Simple, gentle care helps protect your baby and supports a close
              bond between you.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ESSENTIAL_NEWBORN_CARE_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full bg-ivory-warm">
                  <Image
                    src={withBasePath(card.imageUrl)}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-editorial text-2xl font-semibold text-forest">
                    {card.title}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-earth">
                    {card.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04. Your Baby's First Check-ups */}
        <section
          id="first-checkups"
          aria-labelledby="first-checkups-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage">
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>Section 04</span>
              </div>
              <h2
                id="first-checkups-heading"
                className="font-editorial text-3xl font-semibold text-forest sm:text-4xl"
              >
                04. Your Baby’s First Check-ups
              </h2>
              <p className="text-base leading-relaxed text-earth">
                Regular check-ups help your care team follow your baby’s feeding,
                growth, health and development.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs">
                <Image
                  src={withBasePath("/images/paediatrician-consultation.jpg")}
                  alt="Reassuring paediatrician speaking calmly with a parent holding their newborn during a routine check-up"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:p-6">
              <h3 className="font-editorial text-xl font-semibold text-forest">
                Keep track
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                {FIRST_CHECKUPS_KEEP_TRACK.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <CheckupQuestionsHelper />
          </div>
        </section>

        {/* 05. When to Seek Medical Help */}
        <section
          id="seek-help"
          aria-labelledby="seek-help-heading"
          className="scroll-mt-24 rounded-[2rem] border-2 border-amber-400/90 bg-amber-50/90 p-6 text-amber-950 shadow-xs sm:p-10"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-200/80 text-amber-950">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Section 05
                </span>
                <h2
                  id="seek-help-heading"
                  className="font-editorial mt-1 text-3xl font-semibold !text-amber-950 sm:text-4xl"
                >
                  05. When to Seek Medical Help
                </h2>
                <p className="mt-2 text-base font-medium leading-relaxed text-amber-950">
                  Trust your instincts. If your baby seems seriously unwell, do
                  not wait for an online response. Seek urgent medical care.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-950">
                  Seek urgent medical help if your baby
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed sm:text-base">
                  {SEEK_MEDICAL_HELP_SIGNS.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <AlertTriangle
                        className="mt-1 h-4 w-4 shrink-0 text-amber-800"
                        aria-hidden="true"
                      />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-white/85 p-4 text-sm leading-relaxed text-amber-950">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Important
                </p>
                <p className="mt-1 font-medium">{SEEK_MEDICAL_HELP_IMPORTANT}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING SECTION */}
        <section
          aria-labelledby="closing-green-beginning-heading"
          className="rounded-[2rem] bg-forest px-6 py-10 text-ivory shadow-sm sm:px-12 sm:py-12"
        >
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <h2
              id="closing-green-beginning-heading"
              className="font-editorial text-3xl font-semibold !text-ivory sm:text-4xl"
            >
              A New Life. A Greener Beginning.
            </h2>
            <p className="text-base leading-relaxed text-ivory/85">
              As your family begins this beautiful new chapter, Green Beginning
              invites you to celebrate new life with a thoughtful connection to
              nature. Explore your Green Baby Passport and discover the other
              Green Beginning resources created for your family.
            </p>
            <p className="inline-block rounded-full bg-ivory/15 px-5 py-2 text-sm font-semibold text-ivory">
              <span className="tracking-wider uppercase">
                ONE BIRTH. ONE TREE.
              </span>{" "}
              <span className="font-normal text-ivory/90">
                A meaningful beginning for your baby and a greener hope for
                tomorrow.
              </span>
            </p>
            <div className="pt-2">
              <Link
                href="/passport"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-ivory px-7 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm sm:text-base"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Explore Green Baby Passport</span>
              </Link>
            </div>
          </div>
        </section>

        {/* MEDICAL DISCLAIMER & REFERENCE MATERIAL FOR CLINICAL REVIEW */}
        <section
          aria-labelledby="medical-disclaimer-heading"
          className="space-y-5 rounded-3xl border border-sage-border bg-white p-6 text-sm text-earth shadow-xs sm:p-8"
        >
          <div>
            <h2
              id="medical-disclaimer-heading"
              className="text-xs font-bold uppercase tracking-wider text-forest"
            >
              Medical Disclaimer
            </h2>
            <p className="mt-2 leading-relaxed">{MEDICAL_DISCLAIMER}</p>
            {!HOSPITAL_APPROVED_CLINICAL_GUIDANCE.published && (
              <p className="mt-2 text-xs font-medium text-muted">
                Clinical review notice: Published here as general educational
                guidance pending formal written review by a qualified
                paediatrician.
              </p>
            )}
          </div>

          <div className="border-t border-sage-border/60 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-forest">
              Reference Material for Clinical Review
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
              {CLINICAL_REVIEW_REFERENCES.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-forest underline-offset-4 hover:underline"
                  >
                    <span>{ref.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
