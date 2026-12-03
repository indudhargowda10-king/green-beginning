import Link from "next/link";
import { ArrowLeft, Recycle } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { SafeDisposalClient } from "@/components/SafeDisposalClient";

export const metadata = buildPageMetadata({
  title: "Safe Diaper Disposal",
  description:
    "Illustrated step-by-step diaper disposal guide for Home and Hospital routines, aligned with local collection rules.",
  path: "/safe-disposal",
});

export default function SafeDisposalPage() {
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
          <Recycle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hygienic Disposal Guide</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Safe Diaper Disposal
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Switch between Home and Hospital routines below. Instructions are
          structured to match local waste collection rules and ward protocols
          once reviewed.
        </p>
      </header>

      <div className="mt-8">
        <SafeDisposalClient />
      </div>
    </div>
  );
}
