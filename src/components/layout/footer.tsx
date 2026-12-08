"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { submitForm } from "@/lib/forms";

export function Footer() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.currentTarget);
    const { ok } = await submitForm({
      form: "newsletter",
      fields: Object.fromEntries(data) as Record<string, string>,
    }).catch(() => ({ ok: false }));
    setStatus(ok ? "success" : "error");
  }

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-secondary text-secondary-foreground">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold text-white">
              {site.name}
            </span>
          </div>
          <p className="text-sm text-sky/90 max-w-sm leading-relaxed">
            {site.description}
          </p>
          <p className="font-mono text-xs text-mint tabular-nums">
            {site.address.street}, {site.address.city}, {site.address.region}
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-display text-base font-semibold text-white mb-1">
            Quick Links
          </h3>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-sky/90 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2">
          <h3 className="font-display text-base font-semibold text-white mb-1">
            Opening Hours
          </h3>
          <p className="text-sm text-sky/90 tabular-nums">
            Mon – Fri: 8:00 AM – 7:00 PM
          </p>
          <p className="text-sm text-sky/90 tabular-nums">
            Saturday: 9:00 AM – 4:00 PM
          </p>
          <p className="text-sm text-sky/90">Sunday: Emergency On-Call</p>
          <a
            href={`tel:${site.phone}`}
            className="font-mono text-sm text-mint tabular-nums pt-1 hover:underline"
          >
            {site.phoneDisplay}
          </a>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-display text-base font-semibold text-white mb-1">
            Newsletter
          </h3>
          <p className="text-sm text-sky/90">
            Receive seasonal dental wellness tips and studio updates.
          </p>
          {status === "success" ? (
            <p className="text-sm text-mint font-medium pt-1">
              Thank you for subscribing to Aurelia Dental Studio updates.
            </p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 mt-1">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#1C3559] border border-[#445063] text-white placeholder:text-sky/60 text-sm focus:outline-none focus:ring-2 focus:ring-mint"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="px-4 py-2.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-semibold shrink-0 hover:bg-mint hover:text-mint-foreground transition-colors disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Subscribe"}
              </button>
            </form>
          )}
          {status === "error" && (
            <p className="text-xs text-[#FFB4AB]">
              Could not subscribe right now — please email {site.email}.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-sky/80">
          © 2026 {site.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6 text-xs text-sky/80">
          <Link href="/privacy/" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/privacy/" className="hover:text-white transition-colors">
            Patient Rights
          </Link>
          <Link href="/contact-appointment/" className="hover:text-white transition-colors">
            Accessibility
          </Link>
        </div>
      </div>
    </footer>
  );
}
