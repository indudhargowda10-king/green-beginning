import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Globe,
  Hospital,
  MapPin,
  Phone,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trees,
} from "lucide-react";
import { ALL_SEVEN_PAGES, type PageRouteItem } from "@/data/navigation";
import { getPublishedHospitals } from "@/data/hospitals";
import { getServerSiteConfig, withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { NappeeLogo } from "@/components/NappeeLogo";
import { ParisaraLogo } from "@/components/ParisaraLogo";
import { SeedToSaplingJourney } from "@/components/SeedToSaplingJourney";

export const metadata = buildPageMetadata({
  title: "Green Beginning — By Parisara Samrakshana Foundation",
  description:
    "Two lives begin. One beautiful day. A greener tomorrow. One Birth. One Tree. Two Lives. One Beautiful Beginning.",
  path: "/",
});

const ICON_MAP: Record<PageRouteItem["iconName"], typeof BookOpen> = {
  "book-open": BookOpen,
  baby: Baby,
  recycle: Recycle,
  "shield-check": ShieldCheck,
  trees: Trees,
  sparkles: Sparkles,
  hospital: Hospital,
};

export default function HomePage() {
  const config = getServerSiteConfig();
  const publishedHospitals = getPublishedHospitals({
    includeSample: config.showSampleData,
  });

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-ivory pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy Column */}
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sage-border bg-sage-light/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                <span>GREEN BEGINNING</span>
                <span aria-hidden="true">·</span>
                <span>By Parisara Samrakshana Foundation</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.35rem]">
                Two lives begin. One beautiful day. A greener tomorrow.
              </h1>

              <div className="space-y-3 text-base leading-relaxed text-earth sm:text-lg">
                <p>
                  The day your little one enters this world is a day your family
                  will cherish forever.
                </p>
                <p>
                  At Green Beginning, we celebrate that precious moment in a
                  special way. As a baby is born, we plant a tree on the same
                  day — welcoming a new life into the world while giving another
                  life the chance to grow.
                </p>
                <p>
                  One is your little one’s journey. The other is a tree’s
                  journey. And both begin on the same beautiful day.
                </p>
              </div>

              <p className="inline-block rounded-2xl border border-sage-border bg-white px-4 py-2.5 text-sm font-semibold text-forest shadow-2xs">
                One Birth. One Tree. Two Lives. One Beautiful Beginning.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link
                  href="/hospitals"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-base font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark"
                >
                  <Hospital className="h-5 w-5" aria-hidden="true" />
                  <span>Find a Participating Hospital</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#discover-initiative"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-forest/25 bg-white px-6 py-3.5 text-base font-semibold text-forest transition-colors hover:border-forest hover:bg-ivory-warm"
                >
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                  <span>Discover Our Initiative</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ParisaraLogo
                  size="sm"
                  showAttribution
                  attributionTone="dark"
                  logoPath={config.parisaraLogoPath}
                />
                <NappeeLogo
                  size="sm"
                  showAttribution
                  attributionTone="dark"
                  logoPath={config.nappeeLogoPath}
                />
              </div>
            </div>

            {/* Natural Editorial Photography Column */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-sage-border bg-ivory-warm shadow-md">
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                  <Image
                    src={withBasePath("/images/hero-sapling.jpg")}
                    alt="Gentle hands cupping rich dark soil around a newly planted young green sapling in morning sunlight"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-sage-border/70 bg-white/95 px-5 py-3.5 text-xs text-earth sm:text-sm">
                  <span className="font-medium text-forest">
                    One Birth. One Tree. Two Lives.
                  </span>
                  <Link
                    href="/passport"
                    className="shrink-0 font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    Find Your Baby’s Tree →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. A LITTLE LIFE. A LITTLE TREE. A BIGGER TOMORROW. */}
      <section
        id="discover-initiative"
        aria-labelledby="little-life-heading"
        className="scroll-mt-20 border-t border-sage-border/70 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-sage-border bg-ivory-warm shadow-sm">
                <Image
                  src={withBasePath("/images/mother-baby-bonding.jpg")}
                  alt="Newborn baby's tiny fingers resting gently on a parent's finger in soft morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                A Little Life. A Little Tree. A Bigger Tomorrow.
              </span>
              <h2
                id="little-life-heading"
                className="font-editorial text-3xl font-semibold text-forest sm:text-4xl"
              >
                Every child deserves a beautiful beginning. And so does the
                Earth.
              </h2>

              <div className="space-y-3 text-base leading-relaxed text-earth">
                <p>
                  We believe the arrival of a baby is the perfect moment to
                  create something meaningful for the planet.
                </p>
                <p>
                  Through Green Beginning, we collaborate with hospitals and
                  maternity centres to plant a sapling for every baby born at
                  our participating hospitals. A tree that will grow through the
                  years, just as your little one will.
                </p>
                <p>Someday, you can point to that tree and tell your child:</p>
              </div>

              <blockquote className="rounded-3xl border-l-4 border-forest bg-ivory p-5 font-editorial text-lg font-medium italic text-forest shadow-2xs sm:text-xl">
                “The day you came into this world, another life began growing
                too. This tree was planted to celebrate you.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW DOES IT WORK? (with Scroll-Driven Seed-to-Sapling Animation) */}
      <SeedToSaplingJourney />

      {/* 4. FIND YOUR PARTICIPATING HOSPITAL */}
      <section
        aria-labelledby="find-hospital-heading"
        className="bg-ivory py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                Find Your Participating Hospital
              </span>
              <h2
                id="find-hospital-heading"
                className="font-editorial mt-1.5 text-3xl font-semibold text-forest sm:text-4xl"
              >
                Your baby’s green beginning starts here.
              </h2>
              <p className="mt-2 text-base text-earth">
                Check whether your hospital is part of the Green Beginning
                initiative.
              </p>
            </div>
            <Link
              href="/hospitals"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full border border-forest/25 bg-white px-5 py-2.5 text-sm font-semibold text-forest hover:bg-ivory-warm"
            >
              <span>Search Participating Hospitals</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8">
            <h3 className="font-editorial text-2xl font-semibold text-forest">
              Participating Hospitals
            </h3>

            {publishedHospitals.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {publishedHospitals.map((hospital) => (
                  <article
                    key={hospital.id}
                    className="rounded-2xl border border-sage-border/80 bg-ivory/60 p-5"
                  >
                    <h4 className="font-editorial text-xl font-semibold text-forest">
                      {hospital.name}
                    </h4>
                    <p className="mt-1.5 flex items-start gap-2 text-sm text-earth">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>
                        {hospital.address} · {hospital.locality}
                      </span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-forest">
                      {hospital.phone && (
                        <a
                          href={`tel:${hospital.phone.replace(/\s+/g, "")}`}
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>{hospital.phone}</span>
                        </a>
                      )}
                      {hospital.websiteUrl && (
                        <a
                          href={hospital.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          <Globe className="h-4 w-4" aria-hidden="true" />
                          <span>Hospital Website</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-sage-border bg-ivory/60 p-6 text-center sm:p-8">
                <p className="font-semibold text-forest">
                  Approved participating hospital listings will appear here once
                  onboarded.
                </p>
                <p className="mt-1.5 text-sm text-earth">
                  Hospital names, addresses, contact numbers and websites are
                  published after formal confirmation with each hospital.
                </p>
              </div>
            )}

            <p className="mt-5 text-sm font-medium text-forest">
              Not listed?{" "}
              <Link
                href="/hospitals#partner-heading"
                className="underline underline-offset-4 hover:text-forest-dark"
              >
                Ask your hospital about joining Green Beginning.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 5. EVERY TREE HAS A STORY */}
      <section
        aria-labelledby="tree-story-heading"
        className="border-y border-sage-border/70 bg-ivory-warm/70 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                Every Tree Has a Story
              </span>
              <h2
                id="tree-story-heading"
                className="font-editorial text-3xl font-semibold text-forest sm:text-4xl"
              >
                Every sapling planted represents a new beginning.
              </h2>
              <p className="text-base leading-relaxed text-earth">
                Through our plantation activities, we aim to nurture these trees
                and share their growth through photographs and updates.
              </p>
              <p className="text-base font-medium leading-relaxed text-forest">
                Because planting a tree is just the beginning. Helping it grow
                is what makes the difference.
              </p>
              <div className="pt-2">
                <Link
                  href="/tree-journey"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark"
                >
                  <Trees className="h-5 w-5" aria-hidden="true" />
                  <span>See Our Tree Plantations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-sage-border bg-white shadow-sm">
                <Image
                  src={withBasePath("/images/plantation-sapling.jpg")}
                  alt="Thriving young native neem sapling supported with a woven bamboo guard in fertile soil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOR HOSPITALS & 7. ABOUT THE INITIATIVE */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* FOR HOSPITALS */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-sage-border bg-white p-7 shadow-xs sm:p-10">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-sage-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                  For Hospitals
                </span>
                <h2 className="font-editorial text-3xl font-semibold text-forest">
                  Let’s celebrate new beginnings together.
                </h2>
                <p className="text-base leading-relaxed text-earth">
                  We invite hospitals, maternity centres and healthcare
                  professionals to become part of Green Beginning.
                </p>
                <p className="text-base leading-relaxed text-earth">
                  Together, we can turn every birth into an opportunity to give
                  something back to nature. Let’s plant a future, one newborn at
                  a time.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  href="/hospitals#partner-heading"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-dark sm:text-base"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* ABOUT THE INITIATIVE */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-sage-border bg-sage-light/60 p-7 shadow-xs sm:p-10">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                    About the Initiative
                  </span>
                  <ParisaraLogo
                    size="lg"
                    showAttribution={false}
                    logoPath={config.parisaraLogoPath}
                  />
                </div>
                <h2 className="font-editorial text-3xl font-semibold text-forest">
                  An initiative by Parisara Samrakshana Foundation
                </h2>
                <p className="text-base leading-relaxed text-earth">
                  Green Beginning is an initiative by Parisara Samrakshana
                  Foundation, created with a simple belief: every new life
                  deserves a greener world.
                </p>
                <p className="text-base leading-relaxed text-earth">
                  By connecting the joy of childbirth with the act of planting
                  trees, we hope to create a beautiful tradition that families
                  can cherish for generations. Because every new life deserves a
                  greener beginning.
                </p>
              </div>
              <div className="mt-6 rounded-2xl border border-sage-border bg-white px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-sage">
                  GREEN BEGINNING
                </p>
                <p className="font-editorial mt-1 text-lg font-semibold text-forest">
                  One Birth. One Tree. Two Lives. One Beautiful Beginning.
                </p>
                <p className="mt-0.5 text-xs font-medium text-earth">
                  An initiative by Parisara Samrakshana Foundation.
                </p>
              </div>
            </div>
          </div>

          {/* All 7 Dedicated Resources Access Grid */}
          <div aria-labelledby="explore-pages-heading" className="pt-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                Family &amp; Hospital Resources
              </span>
              <h2
                id="explore-pages-heading"
                className="font-editorial mt-1.5 text-2xl font-semibold text-forest sm:text-3xl"
              >
                Explore All Green Beginning Pages
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ALL_SEVEN_PAGES.map((page) => {
                const Icon = ICON_MAP[page.iconName];
                return (
                  <Link
                    key={page.id}
                    href={page.href}
                    className={`group flex flex-col justify-between rounded-3xl border p-5 transition-all ${
                      page.featured
                        ? "border-forest/30 bg-sage-light/60 hover:border-forest"
                        : "border-sage-border bg-white hover:border-forest/40 hover:bg-ivory-warm/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-ivory">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-earth transition-transform group-hover:translate-x-1 group-hover:text-forest"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-editorial text-lg font-semibold text-forest">
                        {page.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-earth">
                        {page.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
