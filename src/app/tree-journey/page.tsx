import Link from "next/link";
import { ArrowLeft, Trees } from "lucide-react";
import { getPublishedTreeUpdates } from "@/data/tree-updates";
import { getServerSiteConfig } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { TreeJourneyClient } from "@/components/TreeJourneyClient";

export const metadata = buildPageMetadata({
  title: "Tree Plantation Details",
  description:
    "Explore native tree species planted, general planting locations, verified impact counts, and seasonal maintenance updates.",
  path: "/tree-journey",
});

export default function TreeJourneyPage() {
  const config = getServerSiteConfig();
  const updates = getPublishedTreeUpdates({
    includeSample: config.showSampleData,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="mt-5 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
          <Trees className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Plantation & Care Log</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Tree Plantation Details
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Follow our planting batches, native species care routines and
          general plantation zones. Filter updates by species or location below.
        </p>
      </header>

      <div className="mt-8">
        <TreeJourneyClient updates={updates} />
      </div>
    </div>
  );
}
