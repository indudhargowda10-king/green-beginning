"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Home,
  Hospital,
  Menu,
  ShieldCheck,
  Sprout,
  X,
  ArrowRight,
} from "lucide-react";
import { ALL_SEVEN_PAGES, DESKTOP_NAV_ITEMS } from "@/data/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            onClick={() => setMobileMenuOpen(false)}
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

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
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

          <div className="flex items-center gap-2">
            <Link
              href="/passport"
              className="hidden min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-dark sm:inline-flex"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Find Your Baby’s Tree</span>
            </Link>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open all pages menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-sage-border bg-white px-3 text-sm font-semibold text-forest shadow-xs lg:hidden"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="h-5 w-5" aria-hidden="true" />
                  <span className="hidden xs:inline">Close</span>
                </>
              ) : (
                <>
                  <Menu className="h-5 w-5" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Compact Drawer covering all 7 pages */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-t border-sage-border bg-ivory px-4 pb-6 pt-4 shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-2xl space-y-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold ${
                  isActive("/")
                    ? "bg-forest text-ivory"
                    : "bg-white text-forest border border-sage-border/70"
                }`}
              >
                <span>Home</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ALL_SEVEN_PAGES.map((page) => {
                  const active = isActive(page.href);
                  return (
                    <Link
                      key={page.id}
                      href={page.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[52px] items-center justify-between rounded-2xl border px-4 py-3 transition-colors ${
                        active
                          ? "border-forest bg-sage-light text-forest font-semibold"
                          : "border-sage-border/70 bg-white text-forest hover:bg-ivory-warm"
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold">
                          {page.title}
                        </span>
                        {page.badge && (
                          <span className="text-[11px] font-medium text-sage">
                            {page.badge}
                          </span>
                        )}
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 opacity-70"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* One-handed Mobile Thumb Navigation Bar (Home, Parents Guide, Passport, Hospitals, Menu) */}
      <nav
        aria-label="Quick mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-sage-border bg-ivory/95 px-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={isActive("/") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/")
                ? "bg-sage-light font-semibold text-forest"
                : "text-earth"
            }`}
          >
            <Home className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            href="/parents-guide"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={isActive("/parents-guide") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/parents-guide")
                ? "bg-forest font-semibold text-ivory"
                : "text-earth"
            }`}
          >
            <BookOpen className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Guide</span>
          </Link>
          <Link
            href="/passport"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={isActive("/passport") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/passport")
                ? "bg-forest font-semibold text-ivory"
                : "text-forest font-semibold"
            }`}
          >
            <ShieldCheck className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Passport</span>
          </Link>
          <Link
            href="/hospitals"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={isActive("/hospitals") ? "page" : undefined}
            className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium ${
              isActive("/hospitals")
                ? "bg-sage-light font-semibold text-forest"
                : "text-earth"
            }`}
          >
            <Hospital className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>Hospitals</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            className="flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-medium text-earth"
          >
            <Menu className="mb-0.5 h-4 w-4" aria-hidden="true" />
            <span>All</span>
          </button>
        </div>
      </nav>
    </>
  );
}
