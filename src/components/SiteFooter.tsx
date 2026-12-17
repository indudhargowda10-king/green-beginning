import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/data/navigation";
import { getServerSiteConfig } from "@/lib/config";
import { ParisaraLogo } from "@/components/ParisaraLogo";

export function SiteFooter() {
  const config = getServerSiteConfig();

  return (
    <footer className="border-t border-sage-border bg-forest text-ivory pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <div>
              <p className="font-editorial text-2xl font-semibold text-ivory">
                Green Beginning
              </p>
              <p className="mt-1 text-sm text-sage-light/90">
                One Birth. One Tree. Two Lives. One Beautiful Beginning.
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ivory/80">
              An initiative by Parisara Samrakshana Foundation, celebrating
              every baby born at a participating hospital by planting a tree on
              the same day.
            </p>
            <div className="pt-2">
              <ParisaraLogo
                size="md"
                showAttribution
                attributionTone="light"
                logoPath={config.parisaraLogoPath}
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-sage-light">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-ivory/85 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/hospitals#partner-with-us"
                  className="inline-flex min-h-[36px] items-center text-sm text-ivory/85 transition-colors hover:text-white hover:underline"
                >
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-sage-light">
              Questions &amp; Contact
            </h2>
            <div className="flex flex-col gap-2.5 text-sm">
              {config.whatsappUrl ? (
                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full bg-ivory/15 px-4 py-2 text-sm font-semibold text-ivory hover:bg-ivory/25"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              ) : (
                <span className="text-xs text-ivory/70">
                  WhatsApp contact button activates once{" "}
                  <code>NEXT_PUBLIC_WHATSAPP_NUMBER</code> is set.
                </span>
              )}

              {config.contactUrl && (
                <a
                  href={config.contactUrl}
                  className="inline-flex min-h-[32px] items-center text-ivory underline-offset-4 hover:underline"
                >
                  Contact Parisara Samrakshana Foundation
                </a>
              )}
              {config.privacyUrl && (
                <a
                  href={config.privacyUrl}
                  className="inline-flex min-h-[32px] items-center text-ivory underline-offset-4 hover:underline"
                >
                  Privacy Notice
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Green Beginning · An initiative by
            Parisara Samrakshana Foundation
          </p>
          <p>Our Earth Is Crying, Let’s Make It Smile Again</p>
        </div>
      </div>
    </footer>
  );
}
