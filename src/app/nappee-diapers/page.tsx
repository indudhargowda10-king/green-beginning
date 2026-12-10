import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Package, Sparkles } from "lucide-react";
import { NAPPEE_PRODUCT_INFO } from "@/data/nappee-product";
import { getServerSiteConfig, withBasePath } from "@/lib/config";
import { buildPageMetadata } from "@/lib/metadata";
import { NappeeLogo } from "@/components/NappeeLogo";
import { PreviewNotice } from "@/components/PreviewNotice";
import { NappeeFeedbackForm } from "@/components/NappeeFeedbackForm";

export const metadata = buildPageMetadata({
  title: "Nappee Baby Diapers",
  description:
    "Nappee Mysuru product information, trial details, and optional parent feedback on fit and comfort.",
  path: "/nappee-diapers",
});

export default function NappeeDiapersPage() {
  const config = getServerSiteConfig();
  const product = NAPPEE_PRODUCT_INFO;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="mt-5 flex flex-col justify-between gap-6 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Initiative Partner</span>
          </div>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
            {product.brandName}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-earth">
            Green Beginning is powered by Nappee Mysuru—supporting participating
            hospitals and celebrating new families by planting a tree for every
            baby.
          </p>
        </div>

        <div className="shrink-0">
          <NappeeLogo
            size="lg"
            showAttribution
            attributionTone="dark"
            logoPath={config.nappeeLogoPath}
          />
        </div>
      </header>

      {/* Verified Product Information & Assets Section */}
      <section aria-labelledby="product-info-heading" className="mt-8 space-y-5">
        <h2
          id="product-info-heading"
          className="font-editorial text-2xl font-semibold text-forest sm:text-3xl"
        >
          Verified Product & Trial Information
        </h2>

        {product.verifiedInfoAvailable ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {product.verifiedProductImage && (
              <div className="overflow-hidden rounded-3xl border border-sage-border bg-white md:col-span-5">
                <div className="relative aspect-square w-full">
                  <Image
                    src={withBasePath(product.verifiedProductImage.url)}
                    alt={product.verifiedProductImage.alt}
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </div>
            )}
            <div className="space-y-4 rounded-3xl border border-sage-border bg-white p-6 md:col-span-7">
              {product.verifiedSummary && (
                <p className="text-base text-earth">{product.verifiedSummary}</p>
              )}
              {product.availableSizes.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-forest">
                    Available Sizes
                  </h3>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {product.availableSizes.map((size) => (
                      <div
                        key={size.label}
                        className="rounded-2xl border border-sage-border bg-ivory p-3 text-sm"
                      >
                        <p className="font-semibold text-forest">{size.label}</p>
                        <p className="text-xs text-earth">{size.weightRange}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <PreviewNotice
              tone="sage"
              title="Awaiting verified product assets & specification sheet"
              description="Product photography, verified material disclosures, available sizes and hospital trial pack details will be published here once supplied by Nappee Mysuru. No unverified product claims are displayed."
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-dashed border-sage-border bg-white/80 p-5">
                <Package className="h-6 w-6 text-sage" aria-hidden="true" />
                <h3 className="font-editorial mt-3 text-lg font-semibold text-forest">
                  Product Photography Slot
                </h3>
                <p className="mt-1 text-sm text-earth">
                  Ready to display official Nappee diaper packaging and product
                  assets when supplied.
                </p>
              </div>
              <div className="rounded-3xl border border-dashed border-sage-border bg-white/80 p-5">
                <h3 className="font-editorial text-lg font-semibold text-forest">
                  Available Sizes Slot
                </h3>
                <p className="mt-1 text-sm text-earth">
                  Verified weight ranges and pack counts will appear here once
                  confirmed.
                </p>
              </div>
              <div className="rounded-3xl border border-dashed border-sage-border bg-white/80 p-5">
                <h3 className="font-editorial text-lg font-semibold text-forest">
                  Hospital Trial Details
                </h3>
                <p className="mt-1 text-sm text-earth">
                  {product.trialDetails?.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Trial Feedback Form */}
      <section aria-labelledby="feedback-section-heading" className="mt-10">
        <h2 id="feedback-section-heading" className="sr-only">
          Nappee Trial Feedback
        </h2>
        <NappeeFeedbackForm isConfigured={config.isFeedbackConfigured} />
      </section>

      {/* Nappee Baby Club Prototype Link */}
      <section
        aria-labelledby="baby-club-promo-heading"
        className="mt-10 flex flex-col justify-between gap-5 rounded-3xl border border-sage-border bg-forest p-6 text-ivory shadow-xs sm:flex-row sm:items-center sm:p-8"
      >
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/15 px-3 py-1 text-xs font-semibold text-sage-light">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Loyalty &amp; Membership Prototype</span>
          </span>
          <h2
            id="baby-club-promo-heading"
            className="font-editorial text-2xl font-semibold !text-ivory sm:text-3xl"
          >
            Explore Nappee Baby Club
          </h2>
          <p className="max-w-xl text-sm text-ivory/85">
            Preview the interactive Digital Membership Card, Loyalty Points
            ledger, Welcome &amp; Birthday offers, 1-tap reordering, and Green
            Beginning integration.
          </p>
        </div>
        <Link
          href="/baby-club"
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm"
        >
          <span>Open Baby Club</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
