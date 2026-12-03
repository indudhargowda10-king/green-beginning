import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Hospital,
  Recycle,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import { ALL_SEVEN_PAGES, type PageRouteItem } from "@/data/navigation";
import { getServerSiteConfig, withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { NappeeLogo } from "@/components/NappeeLogo";
import { SeedToSaplingJourney } from "@/components/SeedToSaplingJourney";

export const metadata = buildPageMetadata({
  title: "Green Beginning — A Greener Beginning for Every New Life",
  description:
    "For every baby born at a participating hospital, Green Beginning plants a tree in their honour. Powered by Nappee Mysuru.",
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
  const featuredPages = ALL_SEVEN_PAGES.filter((p) => p.featured);
  const resourcePages = ALL_SEVEN_PAGES.filter((p) => !p.featured);

  return (
    <>
      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-ivory pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy Column */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage-light/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                <span>Green Beginning</span>
                <span aria-hidden="true">·</span>
                <span>A Greener Beginning for Every New Life</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                Welcome, Little One!
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-earth sm:text-xl">
                For every baby born at a participating hospital, Green Beginning
                plants a tree in their honour.
              </p>

              {/* Thumb-friendly Primary & Secondary Actions */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link
                  href="/passport"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-base font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark"
                >
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Find Your Baby’s Tree</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/hospitals"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-forest/25 bg-white px-6 py-3.5 text-base font-semibold text-forest transition-colors hover:border-forest hover:bg-ivory-warm"
                >
                  <Hospital className="h-5 w-5" aria-hidden="true" />
                  <span>View Listed Hospitals</span>
                </Link>
              </div>

              {/* Hero Attribution & Supplied Nappee Logo */}
              <div className="pt-3">
                <NappeeLogo
                  size="md"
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
                    Celebrate a birth with a living, growing legacy
                  </span>
                  <Link
                    href="/tree-journey"
                    className="shrink-0 font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    See plantations →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Seed-to-Sapling Journey */}
      <SeedToSaplingJourney />

      {/* Seven Dedicated Pages Directory */}
      <section
        aria-labelledby="explore-pages-heading"
        className="bg-ivory py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-sage">
              Everything for New Parents
            </span>
            <h2
              id="explore-pages-heading"
              className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              Explore Guides, Tree Records & Hospitals
            </h2>
            <p className="mt-2.5 text-base text-earth">
              Tap any card below—designed for quick, one-handed browsing straight
              from your hospital QR card.
            </p>
          </div>

          {/* Highlighted Priority Cards: Green Baby Passport & Listed Hospitals */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredPages.map((page) => {
              const Icon = ICON_MAP[page.iconName];
              const isPassport = page.id === "passport";
              return (
                <Link
                  key={page.id}
                  href={page.href}
                  className={`group flex min-h-[156px] flex-col justify-between rounded-3xl border p-6 shadow-sm transition-all sm:p-7 ${
                    isPassport
                      ? "border-forest bg-forest text-ivory hover:bg-forest-dark"
                      : "border-forest/25 bg-sage-light/75 text-forest hover:border-forest hover:bg-sage-light"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isPassport
                          ? "bg-ivory/15 text-ivory"
                          : "bg-forest text-ivory"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {page.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isPassport
                            ? "bg-ivory/15 text-ivory"
                            : "bg-white text-forest border border-sage-border"
                        }`}
                      >
                        {page.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-editorial text-2xl font-semibold ${
                          isPassport ? "!text-ivory" : "text-forest"
                        }`}
                      >
                        {page.title}
                      </h3>
                      <ArrowRight
                        className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed sm:text-base ${
                        isPassport ? "text-ivory/85" : "text-earth"
                      }`}
                    >
                      {page.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Remaining 5 Resource & Initiative Cards (7 Cards Total) */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resourcePages.map((page) => {
              const Icon = ICON_MAP[page.iconName];
              return (
                <Link
                  key={page.id}
                  href={page.href}
                  className="group flex min-h-[144px] flex-col justify-between rounded-3xl border border-sage-border bg-white p-6 shadow-xs transition-all hover:border-forest/40 hover:bg-ivory-warm/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-light text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowRight
                      className="h-5 w-5 text-earth transition-transform group-hover:translate-x-1 group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-editorial text-xl font-semibold text-forest">
                      {page.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-earth">
                      {page.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
