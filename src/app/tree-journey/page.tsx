import Link from "next/link";
import { ArrowLeft, Trees } from "lucide-react";
import { getPublishedTreeUpdates } from "@/data/tree-updates";
import { buildPageMetadata } from "@/lib/metadata";
import { TreeJourneyClient } from "@/components/TreeJourneyClient";

export const metadata = buildPageMetadata({
  title: "Our Growing Trees",
  description:
    "Photographs and verified updates showing our saplings taking root and growing alongside your child.",
  path: "/tree-journey",
});

export default function TreeJourneyPage() {
  const updates = getPublishedTreeUpdates();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to The Story</span>
      </Link>

      <header className="mt-5 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
          <Trees className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Green Beginning</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Our Growing Trees
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Photographs and verified updates showing the trees growing—because
          helping each sapling thrive is what makes the difference.
        </p>
      </header>

      <div className="mt-8">
        <TreeJourneyClient updates={updates} />
      </div>
    </div>
  );
}
