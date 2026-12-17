"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Hospital, Sprout, Trees, Handshake } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/data/navigation";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-forest focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-sage-border/80 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-ivory shadow-xs">
              <Sprout className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="font-editorial block text-lg font-semibold leading-none text-forest sm:text-xl">
                Green Beginning
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-earth">
                Parisara Samrakshana Foundation
              </span>
            </div>
          </Link>

          {/* Focused 3-Pillar Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 md:flex"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sage-light text-forest font-semibold"
                      : "text-earth hover:bg-ivory-warm hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/hospitals#partner-with-us"
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark sm:inline-flex"
          >
            <Handshake className="h-4 w-4" aria-hidden="true" />
            <span>Partner With Us</span>
          </Link>
        </div>
      </header>

      {/* Clean Mobile Thumb Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-sage-border bg-ivory/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/")
                ? "bg-forest font-semibold text-ivory"
                : "text-earth"
            }`}
          >
            <BookOpen className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>The Story</span>
          </Link>
          <Link
            href="/hospitals"
            aria-current={isActive("/hospitals") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/hospitals")
                ? "bg-forest font-semibold text-ivory"
                : "text-earth"
            }`}
          >
            <Hospital className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Hospitals</span>
          </Link>
          <Link
            href="/tree-journey"
            aria-current={isActive("/tree-journey") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/tree-journey")
                ? "bg-forest font-semibold text-ivory"
                : "text-earth"
            }`}
          >
            <Trees className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Trees</span>
          </Link>
          <Link
            href="/hospitals#partner-with-us"
            className="flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-semibold text-forest"
          >
            <Handshake className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Partner</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
