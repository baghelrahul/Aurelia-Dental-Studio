import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  doctors,
  journalPosts,
  services,
  stats,
  testimonials,
  transformations,
} from "@/lib/clinic-data";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Aurelia Dental Studio — Modern Luxury Dental Care in Manhattan, NY",
  description:
    "Experience calm, minimally invasive cosmetic and restorative dentistry led by board-certified specialists in Manhattan, New York.",
};

export default function HomePage() {
  const featuredServices = services.filter((s) => s.featured);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-background py-12 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-mint text-mint-foreground text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Precision &amp; Comfort-First Dentistry</span>
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[56px] lg:leading-[62px] font-bold tracking-tight text-foreground">
              Refined Dental Care Built Around Your Comfort
            </h1>

            <p className="text-lg text-muted-foreground max-w-prose leading-relaxed">
              Experience calm, minimally invasive cosmetic and restorative dentistry led by board-certified specialists in a serene Manhattan clinical setting.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/contact-appointment/"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-hover transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <Link
                href="/dental-services/"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-background text-primary border border-border text-[15px] font-semibold hover:bg-sky transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-border bg-muted">
              <Image
                src="/images/hero-dentist-patient.jpg"
                alt="Lead dentist consulting with a smiling patient in a bright modern suite"
                width={1200}
                height={900}
                priority
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-sky py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="p-6 rounded-2xl bg-background border border-border flex flex-col gap-1"
            >
              <span
                className={`font-display text-3xl lg:text-[44px] lg:leading-[50px] font-bold tabular-nums ${
                  item.tone === "primary" ? "text-primary" : "text-secondary"
                }`}
              >
                {item.value}
              </span>
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Clinic Preview */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-border">
              <Image
                src="/images/clinic-interior-lounge.jpg"
                alt="Aurelia Dental Studio minimalist reception lounge"
                width={1200}
                height={750}
                className="w-full h-auto object-cover aspect-[16/10]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Our Philosophy
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground leading-tight">
              Where Hospital-Grade Hygiene Meets Calm Hospitality
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Every detail at Aurelia Dental Studio is designed to replace dental anxiety with clarity and ease. From private sunlit treatment suites to unhurried, transparent treatment planning, we treat every patient with uncompromised care.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "Hospital-grade sterilization",
                "Gentle sedation options",
                "Digital 3D smile previews",
                "Transparent fee schedules",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dental Treatments */}
      <section className="bg-muted py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Comprehensive Care
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
                Signature Dental Treatments
              </h2>
            </div>
            <Link
              href="/dental-services/"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.slug}
                className="h-full flex flex-col justify-between p-6 rounded-2xl bg-background border border-border shadow-sm hover:-translate-y-0.5 transition-transform"
              >
                <div className="flex flex-col gap-2">
                  <div className="rounded-xl overflow-hidden mb-2">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      width={800}
                      height={480}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-secondary">
                    {service.subtitle}
                  </p>
                  <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
                    {service.homeDesc}
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-secondary hover:text-primary transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              The Aurelia Standard
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Why Discerning Patients Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "3D Digital Precision",
                desc: "Low-dose CBCT scanning and optical impressions eliminate messy putty trays.",
              },
              {
                icon: Award,
                title: "Specialist Team",
                desc: "Prosthodontists, orthodontists, and endodontists collaborating under one roof.",
              },
              {
                icon: ShieldCheck,
                title: "Painless Protocols",
                desc: "Computer-assisted local anesthesia and gentle laser techniques for calm visits.",
              },
              {
                icon: CalendarCheck,
                title: "Tailored Care Plans",
                desc: "Every treatment sequence is custom-built around your schedule and comfort goals.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-2.5"
                >
                  <Icon className="w-7 h-7 text-secondary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Specialists */}
      <section className="bg-sky py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Clinical Leadership
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
                Meet Our Dental Specialists
              </h2>
            </div>
            <Link
              href="/our-doctors/"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors"
            >
              <span>View Full Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doc) => (
              <article
                key={doc.name}
                className="h-full flex flex-col justify-between p-4 rounded-2xl bg-background border border-border shadow-sm"
              >
                <div>
                  <div className="rounded-xl overflow-hidden mb-4 bg-muted">
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      width={600}
                      height={600}
                      className="w-full h-64 object-cover object-top"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-secondary mt-0.5 mb-2">
                    {doc.credentials}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {doc.bio}
                  </p>
                </div>
                <Link
                  href="/our-doctors/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                >
                  <span>View Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Transformations */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Clinical Outcomes
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Before &amp; After Transformations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformations.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-muted overflow-hidden flex flex-col"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={500}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6 flex flex-col gap-2">
                  <span className="self-start px-3 py-0.5 rounded-full bg-mint text-mint-foreground text-xs font-semibold">
                    {item.badge}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dental Technology Section */}
      <section className="bg-muted py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Modern Equipment
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground leading-tight">
              Advanced Diagnostics for Safer, Faster Care
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Our suites integrate ultra-low-dose 3D CBCT tomography, optical intraoral scanners, and soft-tissue dental lasers so every diagnosis is immediate and visual.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-background border border-border">
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  3D CBCT Imaging
                </h3>
                <p className="text-sm text-muted-foreground">
                  Sub-millimeter bone and nerve mapping for safe implant placement.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-background border border-border">
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  iTero Optical Scan
                </h3>
                <p className="text-sm text-muted-foreground">
                  Instant 3D tooth models in 90 seconds without gag-inducing trays.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-border">
              <Image
                src="/images/tech-3d-scanner.jpg"
                alt="Modern 3D CBCT dental scanner suite"
                width={1200}
                height={675}
                className="w-full h-auto object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Patient Stories
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Trusted by Thousands of Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="p-6 rounded-2xl bg-muted border border-border flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-secondary mb-3" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-semibold shrink-0 ${
                      t.tone === "primary"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.treatment}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <CtaBanner
        title="Ready for Your Healthiest, Most Confident Smile?"
        subtitle="Reserve a comprehensive consultation with our specialists. Same-week appointments and evening hours available."
        showPhone
      />

      {/* Blog Preview */}
      <section id="blog" className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Patient Journal
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Latest Dental Health Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journalPosts.map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-muted border border-border hover:bg-sky transition-colors"
              >
                <div className="mb-3">
                  <span className="text-xs font-semibold text-secondary">
                    {post.meta}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-secondary mt-1 transition-colors">
                    {post.title}
                  </h3>
                </div>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {post.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
