import Link from "next/link";
import { ArrowLeft, Hospital } from "lucide-react";
import { getPublishedHospitals } from "@/data/hospitals";
import { getServerSiteConfig } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { HospitalsClient } from "@/components/HospitalsClient";

export const metadata = buildPageMetadata({
  title: "Listed Hospitals",
  description:
    "Search participating hospitals by name or locality, view directions and contact details, or partner with Green Beginning.",
  path: "/hospitals",
});

export default function HospitalsPage() {
  const config = getServerSiteConfig();
  const hospitals = getPublishedHospitals({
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
          <Hospital className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hospital Network</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Participating Hospitals
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Find hospitals participating in Green Beginning by name or locality,
          or reach out to bring the initiative to your maternity centre.
        </p>
      </header>

      <div className="mt-8">
        <HospitalsClient
          hospitals={hospitals}
          isEnquiryConfigured={config.isHospitalEnquiryConfigured}
        />
      </div>
    </div>
  );
}
