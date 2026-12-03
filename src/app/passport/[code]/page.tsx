import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getServerSiteConfig } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { PassportClient } from "@/components/PassportClient";

export const metadata = buildPageMetadata({
  title: "Green Baby Passport",
  description:
    "Private tree passport portal for families participating in Green Beginning, powered by Nappee Mysuru.",
  path: "/passport",
  noIndex: true,
});

export function generateStaticParams() {
  return [
    { code: "SAMPLE-GROWTH" },
    { code: "SAMPLE-PLANTED" },
    { code: "SAMPLE-AWAITING" },
  ];
}

interface PassportCodePageProps {
  params: Promise<{ code: string }>;
}

export default async function PassportCodePage({
  params,
}: PassportCodePageProps) {
  const config = getServerSiteConfig();
  const { code } = await params;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="mt-5 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Private Tree Record</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
          Green Baby Passport
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-earth sm:text-lg">
          Viewing your secure hospital-issued passport link. Family details
          remain private and excluded from search indexes.
        </p>
      </header>

      <div className="mt-8">
        <PassportClient
          isBackendConfigured={config.isPassportBackendConfigured}
          showSampleData={config.showSampleData}
          initialCode={decodeURIComponent(code)}
        />
      </div>
    </div>
  );
}
