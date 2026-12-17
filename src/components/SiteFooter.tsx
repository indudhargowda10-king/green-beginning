import Link from "next/link";
import { ALL_SEVEN_PAGES } from "@/data/navigation";
import { getServerSiteConfig } from "@/lib/config";
import { NappeeLogo } from "@/components/NappeeLogo";
import { ParisaraLogo } from "@/components/ParisaraLogo";

export function SiteFooter() {
  const config = getServerSiteConfig();

  return (
    <footer className="border-t border-sage-border bg-forest text-ivory pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div>
              <p className="font-editorial text-2xl font-semibold text-ivory">
                Green Beginning
              </p>
              <p className="mt-1 text-sm text-sage-light/90">
                A Greener Beginning for Every New Life
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ivory/80">
              Celebrating every baby born at a participating hospital by
              planting a tree in their honour—supporting families with trusted
              resources and transparent growth updates.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <ParisaraLogo
                size="md"
                showAttribution
                attributionTone="light"
                logoPath={config.parisaraLogoPath}
              />
              <NappeeLogo
                size="md"
                showAttribution
                attributionTone="light"
                logoPath={config.nappeeLogoPath}
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-sage-light">
              Explore Pages
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[36px] items-center text-sm text-ivory/85 transition-colors hover:text-white hover:underline"
                >
                  Home
                </Link>
              </li>
              {ALL_SEVEN_PAGES.map((page) => (
                <li key={page.id}>
                  <Link
                    href={page.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-ivory/85 transition-colors hover:text-white hover:underline"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/baby-club"
                  className="inline-flex min-h-[36px] items-center text-sm text-sage-light transition-colors hover:text-white hover:underline"
                >
                  Nappee Baby Club (Prototype)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-sage-light">
              Privacy & Contact
            </h2>
            <p className="text-xs leading-relaxed text-ivory/75">
              Baby and family details are never published on public pages, URLs
              or social previews.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              {config.contactUrl ? (
                <a
                  href={config.contactUrl}
                  className="inline-flex min-h-[36px] items-center text-ivory underline-offset-4 hover:underline"
                >
                  Contact Nappee Mysuru
                </a>
              ) : (
                <span className="text-xs text-ivory/60">
                  Contact link will appear once destination is configured
                </span>
              )}
              {config.privacyUrl ? (
                <a
                  href={config.privacyUrl}
                  className="inline-flex min-h-[36px] items-center text-ivory underline-offset-4 hover:underline"
                >
                  Privacy Notice
                </a>
              ) : (
                <span className="text-xs text-ivory/60">
                  Privacy policy link will appear once configured
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Green Beginning · Powered by Nappee Mysuru</p>
          <p>Built for hospital QR access & one-handed mobile care</p>
        </div>
      </div>
    </footer>
  );
}
