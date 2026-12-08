"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeCheck, Calendar, Menu, Sparkles, X } from "lucide-react";
import { site } from "@/lib/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
            <p className="text-sm">
              Complimentary 3D Smile Consultation for New Patients this month
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${site.phone}`}
              className="font-mono text-xs sm:text-sm tabular-nums text-sky hover:text-mint transition-colors"
            >
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact-appointment/"
              className="text-xs sm:text-sm font-semibold underline underline-offset-4 hover:text-mint transition-colors"
            >
              Claim Offer
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Main Navbar */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold text-primary leading-none">
                Aurelia
              </span>
              <span className="text-[11px] font-semibold text-secondary tracking-widest mt-0.5">
                DENTAL STUDIO
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {site.nav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[15px] font-semibold transition-colors ${
                    isActive
                      ? "text-secondary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact-appointment/"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-hover transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted text-foreground border border-border"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-background px-6 py-6">
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {site.nav.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-[15px] font-semibold py-1 ${
                      isActive ? "text-secondary" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact-appointment/"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
