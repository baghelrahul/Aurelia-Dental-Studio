import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Eye, Flag, ShieldCheck } from "lucide-react";
import { doctors } from "@/lib/clinic-data";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "About Us — Manhattan Dental Specialists",
  description:
    "Founded in 2008 on Madison Avenue, Aurelia Dental Studio unites 12 board-certified specialists in a serene, hospital-grade clinical setting.",
};

export default function AboutUsPage() {
  return (
    <>
      {/* Inner Hero */}
      <section className="bg-sky py-14 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              About Aurelia Dental Studio
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-foreground">
              Thoughtful Dentistry Designed Around Trust and Precision
            </h1>
            <p className="text-lg text-muted-foreground max-w-prose leading-relaxed">
              Founded in 2008, Aurelia Dental Studio brings together multi-specialty clinicians, hospital-grade sterilization, and a serene architectural environment in Midtown Manhattan.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="p-6 rounded-2xl bg-background border border-border flex items-center gap-4">
              <Award className="w-10 h-10 text-secondary shrink-0" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  ADA Accredited Practice
                </p>
                <p className="text-sm text-muted-foreground">
                  Top-rated Manhattan Studio 2020–2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-border">
              <Image
                src="/images/clinic-interior-lounge.jpg"
                alt="Aurelia Dental Studio reception lounge"
                width={1200}
                height={750}
                priority
                className="w-full h-auto object-cover aspect-[16/10]"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground">
              A Sanctuary for Long-Term Oral Health
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              When Dr. Elena Rostova and Dr. Marcus Chen opened Aurelia Dental Studio on Madison Avenue, their goal was simple: create a clinical home where patients never feel rushed, judged, or uncertain about their care.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Today, our 12-specialist team collaborates across cosmetic, restorative, orthodontic, and endodontic disciplines—ensuring cohesive care under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="bg-muted py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Guiding Principles
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Mission, Vision &amp; Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Flag,
                title: "Our Mission",
                desc: "Deliver minimally invasive, evidence-based dentistry in an atmosphere of genuine warmth and complete transparency.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                desc: "Set the standard for luxury preventive healthcare where digital precision makes every dental visit calm and predictable.",
              },
              {
                icon: ShieldCheck,
                title: "Core Values",
                desc: "Clinical integrity, conservative tooth preservation, uncompromising sterilization, and unhurried patient education.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl bg-background border border-border flex flex-col gap-3"
                >
                  <Icon className="w-7 h-7 text-secondary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Our Specialists
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
                Meet Our Expert Dental Team
              </h2>
            </div>
            <Link
              href="/our-doctors/"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors"
            >
              <span>Full Doctor Directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doc) => (
              <div
                key={doc.name}
                className="p-4 rounded-2xl bg-muted border border-border"
              >
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={600}
                  height={600}
                  className="w-full h-60 object-cover object-top rounded-xl mb-4"
                />
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {doc.name}
                </h3>
                <p className="text-xs font-semibold text-secondary mt-0.5">
                  {doc.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Infrastructure */}
      <section className="bg-sky py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Our Space
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1">
              Clinic Infrastructure &amp; Private Suites
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: "/images/clinic-interior-lounge.jpg",
                alt: "Patient reception lounge",
                title: "Serene Patient Lounge",
                desc: "Acoustic comfort, herbal refreshments, and zero waiting room stress.",
              },
              {
                img: "/images/clinic-treatment-suite.jpg",
                alt: "Private dental treatment suite",
                title: "Private Treatment Suites",
                desc: "Ergonomic memory-foam chairs, HEPA-13 air filtration, and natural light.",
              },
              {
                img: "/images/tech-3d-scanner.jpg",
                alt: "Digital diagnostic imaging bay",
                title: "Digital Imaging Suite",
                desc: "Dedicated 3D CBCT and digital smile design workstation.",
              },
            ].map((suite) => (
              <div
                key={suite.title}
                className="rounded-2xl overflow-hidden border border-border bg-background"
              >
                <Image
                  src={suite.img}
                  alt={suite.alt}
                  width={800}
                  height={500}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {suite.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{suite.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations & Why Patients Trust Us */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Accreditations
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Certifications &amp; Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["American Dental Association", "Active Member Practice"],
                ["AACD Accredited", "Cosmetic Dentistry Excellence"],
                ["OSHA & CDC Gold", "Class-B Autoclave Sterilization"],
                ["4.98 / 5.0 Rating", "1,200+ Verified Patient Reviews"],
              ].map(([title, sub]) => (
                <div key={title} className="p-4 rounded-xl bg-muted border border-border">
                  <p className="font-display text-base font-semibold text-primary">
                    {title}
                  </p>
                  <p className="text-sm text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Patient Assurance
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Why Patients Trust Us
            </h2>
            <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Conservative Treatment Philosophy
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    We preserve healthy tooth structure whenever possible and never recommend unnecessary procedures.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Direct Specialist Access
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Every follow-up and diagnostic review is led directly by your assigned doctor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Experience Aurelia Dental Studio in Person"
        subtitle="Schedule your comprehensive new-patient visit at our Madison Avenue studio."
      />
    </>
  );
}
