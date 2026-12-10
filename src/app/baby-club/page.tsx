import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getServerSiteConfig } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { NappeeLogo } from "@/components/NappeeLogo";
import { BabyClubClient } from "@/components/baby-club/BabyClubClient";

export const metadata = buildPageMetadata({
  title: "Nappee Baby Club — Membership & Loyalty",
  description:
    "Join Nappee Baby Club for a digital membership card, loyalty points, welcome & birthday offers, free samples, 1-tap reordering, and Green Beginning impact updates.",
  path: "/baby-club",
});

export default function BabyClubPage() {
  const config = getServerSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/nappee-diapers"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Nappee Baby Diapers</span>
        </Link>
        <Link
          href="/"
          className="text-xs font-semibold text-earth hover:text-forest hover:underline"
        >
          Green Beginning Home
        </Link>
      </div>

      <header className="mt-5 flex flex-col justify-between gap-6 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Membership &amp; Loyalty Prototype</span>
          </div>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
            Nappee Baby Club
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-earth">
            More savings, loyalty points, milestone surprises, 1-tap
            reordering and verified Green Beginning updates—designed to live
            right inside your Nappee experience.
          </p>
        </div>

        <div className="shrink-0">
          <NappeeLogo
            size="md"
            showAttribution
            attributionTone="dark"
            logoPath={config.nappeeLogoPath}
          />
        </div>
      </header>

      <div className="mt-8">
        <BabyClubClient />
      </div>
    </div>
  );
}
