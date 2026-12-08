import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "3D-Guided Dental Implants in Manhattan",
  description:
    "Permanent, lifelike tooth replacement engineered with 3D CBCT planning at Aurelia Dental Studio in New York for comfortable healing and lifelong bite stability.",
};

export default function DentalImplantsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sky py-14 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <Link
              href="/dental-services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Dental Services</span>
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-foreground">
              3D-Guided Dental Implants
            </h1>
            <p className="text-lg text-muted-foreground max-w-prose leading-relaxed">
              Permanent, lifelike tooth replacement engineered with digital CBCT planning for comfortable healing and lifelong bite stability.
            </p>
            <div className="pt-2">
              <Link
                href="/contact-appointment/"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-hover transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Implant Consultation</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-border bg-background">
              <Image
                src="/images/service-implants.jpg"
                alt="3D guided dental implant consultation"
                width={1200}
                height={900}
                priority
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Introduction + Benefits */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Overview
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground">
              Treatment Introduction
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Dental implants replace both the root and crown of a missing tooth using biocompatible titanium or zirconia posts. Unlike traditional bridges, implants preserve adjacent healthy enamel and stimulate natural jawbone density.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              At Aurelia Dental Studio, every implant is digitally mapped in 3D before your visit, allowing minimally invasive placement with minimal post-procedure swelling.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-7 rounded-2xl bg-muted border border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Key Benefits of Treatment
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  "Looks, feels, and functions like a natural tooth with full chewing power.",
                  "Prevents jawbone resorption and maintains natural facial contours.",
                  "Zero impact on neighboring healthy teeth (unlike conventional bridges).",
                  "99.4% clinical success rate backed by lifetime crown craftsmanship warranty.",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-[15px] text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Signs You May Benefit */}
      <section className="bg-muted py-14 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-6">
            Signs You May Benefit From Dental Implants
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Single or Multiple Missing Teeth", "Gaps affecting your smile confidence or chewing comfort."],
              ["Loose Dentures or Partials", "Seeking stable, non-slipping implant-supported retention."],
              ["Severely Cracked Tooth", "When a natural tooth cannot be saved with endodontic care."],
              ["Shifting Adjacent Teeth", "Preventing bite collapse around an older extraction site."],
            ].map(([title, desc]) => (
              <div key={title} className="p-5 rounded-xl bg-background border border-border">
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Journey */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mb-8">
            Step-by-Step Implant Journey
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["01", "3D CBCT & Scan", "Digital bone density mapping and virtual surgical guide fabrication."],
              ["02", "Guided Placement", "45-minute comfortable placement under local anesthesia or gentle sedation."],
              ["03", "Osseointegration", "Natural bone bonding over 8–12 weeks while wearing a custom aesthetic temporary."],
              ["04", "Custom Ceramic Crown", "Hand-shaded porcelain crown torqued permanently into place."],
            ].map(([num, title, desc]) => (
              <div key={num} className="p-6 rounded-2xl bg-muted border border-border">
                <span className="font-mono text-xs font-semibold text-secondary">{num}</span>
                <h3 className="font-display text-xl font-semibold text-foreground mt-1 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Outcome */}
      <section className="bg-sky py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Image
              src="/images/tech-3d-scanner.jpg"
              alt="3D CBCT dental implant scanner"
              width={1200}
              height={675}
              className="w-full h-auto object-cover rounded-3xl border border-border aspect-video"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Technology &amp; Outcomes
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Computer-Guided Surgical Precision
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              By merging 3D CBCT scans with optical surface impressions, Dr. Marcus Chen plans implant angulation to 0.1mm accuracy—often eliminating sutures and accelerating recovery.
            </p>
            <div className="p-4 rounded-2xl bg-background border border-border flex items-center gap-4">
              <Image
                src="/images/patient-smile-after.jpg"
                alt="Completed single-tooth implant crown result"
                width={160}
                height={120}
                className="w-24 h-20 object-cover rounded-lg shrink-0"
              />
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  Verified Case Outcome
                </h3>
                <p className="text-sm text-muted-foreground">
                  Upper lateral incisor zirconia implant with seamless gum-line emergence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs + Related */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-4">
              <details className="rounded-2xl bg-muted border border-border p-6">
                <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                  How long does a dental implant last?
                </summary>
                <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                  With routine hygiene and regular checkups, the titanium implant post can last a lifetime, while ceramic crowns typically last 15–25+ years.
                </p>
              </details>
              <details className="rounded-2xl bg-muted border border-border p-6">
                <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                  Can I get a temporary tooth the same day?
                </summary>
                <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                  Yes. For front teeth and full-arch cases, we provide an immediate aesthetic provisional crown so you never leave with a visible gap.
                </p>
              </details>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-6">
              Related Dental Services
            </h2>
            <div className="flex flex-col gap-3">
              {[
                ["Dental Crowns & Bridges", "Metal-free zirconia restorations"],
                ["Smile Makeover", "Full-arch cosmetic planning"],
                ["Tooth Extraction", "Atraumatic removal & bone preservation"],
              ].map(([title, sub]) => (
                <Link
                  key={title}
                  href="/dental-services/"
                  className="p-4 rounded-xl bg-muted border border-border flex items-center justify-between hover:bg-sky transition-colors"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{sub}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-secondary" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Schedule Your 3D Implant Assessment"
        subtitle="Meet Dr. Marcus Chen for a comprehensive bone scan and transparent treatment quote."
      />
    </>
  );
}
