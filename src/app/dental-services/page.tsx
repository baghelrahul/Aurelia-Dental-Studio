import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { services } from "@/lib/clinic-data";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Dental Services — Cosmetic & Implant Care",
  description:
    "Explore all 10 clinical and cosmetic dental services at Aurelia Dental Studio in Manhattan, from 3D-guided implants to veneers and clear aligners.",
};

export default function DentalServicesPage() {
  return (
    <>
      {/* Services Hero */}
      <section className="bg-sky py-14 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Full-Spectrum Care
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-foreground">
              Comprehensive Dental Services Tailored to Your Smile
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From routine preventive cleanings to 3D-guided implants and full smile makeovers, every treatment is performed with precision and gentle care.
            </p>
          </div>
          <Link
            href="/contact-appointment/"
            className="self-start lg:self-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-hover transition-colors shrink-0"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Schedule Consultation</span>
          </Link>
        </div>
      </section>

      {/* All 10 Dental Service Cards */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Treatment Directory
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              All Clinical &amp; Cosmetic Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="h-full flex flex-col justify-between p-6 rounded-2xl bg-muted border border-border"
              >
                <div>
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={800}
                    height={440}
                    className="w-full h-44 object-cover rounded-xl mb-4"
                  />
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {service.directoryDesc}
                  </p>
                </div>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-secondary hover:text-primary transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Treatment Process */}
      <section className="bg-sky py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Patient Journey
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Our 4-Step Treatment Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              [
                "Step 1",
                "Digital Consultation",
                "3D intraoral scan, low-dose X-rays, and an unhurried conversation about your goals.",
              ],
              [
                "Step 2",
                "Custom Treatment Plan",
                "Clear timeline, visual smile preview, and itemized pricing before any commitment.",
              ],
              [
                "Step 3",
                "Gentle Clinical Care",
                "Precision treatment in a calm private suite with comfort-first anesthesia protocols.",
              ],
              [
                "Step 4",
                "Ongoing Maintenance",
                "Tailored hygiene follow-ups to protect your investment for decades.",
              ],
            ].map(([step, title, desc]) => (
              <div
                key={step}
                className="p-6 rounded-2xl bg-background border border-border"
              >
                <span className="font-mono text-xs font-semibold text-secondary">
                  {step}
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground mt-1 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Common Questions
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Service &amp; Insurance FAQs
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <details className="group rounded-2xl bg-muted border border-border p-6">
              <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                How do I know which treatment option is right for me?
              </summary>
              <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                During your initial consultation, your specialist reviews 3D imaging with you chairside and outlines conservative, staged options tailored to your budget and timeline.
              </p>
            </details>

            <details className="group rounded-2xl bg-muted border border-border p-6">
              <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                Do you offer sedation for anxious patients?
              </summary>
              <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                Yes. We provide nitrous oxide, oral conscious sedation, and IV sedation supervised by certified clinicians.
              </p>
            </details>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Not Sure Where to Start?"
        subtitle="Book a complimentary 3D smile consultation and receive a personalized care roadmap."
      />
    </>
  );
}
