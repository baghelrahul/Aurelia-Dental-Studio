import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { doctors } from "@/lib/clinic-data";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Our Doctors — Manhattan Dental Specialists",
  description:
    "Meet Aurelia Dental Studio's multidisciplinary Manhattan dental team: Dr. Elena Rostova, Dr. Marcus Chen, Dr. Sophia Patel, and Dr. David Keller.",
};

export default function OurDoctorsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-sky py-14 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Our Dental Specialists
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-foreground mt-1 mb-4 max-w-3xl">
            Board-Certified Clinicians Dedicated to Gentle Precision
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Our multidisciplinary team brings together cosmetic dentists, implantologists, orthodontists, and endodontists trained at leading institutions.
          </p>
        </div>
      </section>

      {/* Doctor Profile Grid */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <article
              key={doc.name}
              className="h-full flex flex-col justify-between p-4 rounded-2xl bg-muted border border-border"
            >
              <div>
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={600}
                  height={650}
                  className="w-full h-72 object-cover object-top rounded-xl mb-4"
                />
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {doc.name}
                </h2>
                <p className="text-xs font-semibold text-secondary mt-0.5 mb-1">
                  {doc.school}
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  {doc.specialtyExp}
                </p>
              </div>
              <a
                href="#featured-doctor"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary pt-3 border-t border-border transition-colors"
              >
                <span>View Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Specialist Profile */}
      <section id="featured-doctor" className="bg-muted py-14 lg:py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <div className="p-4 rounded-2xl bg-background border border-border flex flex-col gap-3">
              <Image
                src="/images/doctor-elena-rostova.jpg"
                alt="Dr. Elena Rostova portrait"
                width={600}
                height={800}
                className="w-full h-auto object-cover object-top rounded-xl aspect-[3/4]"
              />
              <span className="self-start px-3 py-1 rounded-full bg-mint text-mint-foreground text-xs font-semibold">
                Lead Cosmetic Dentist
              </span>
              <h3 className="font-display text-xl font-semibold text-foreground">
                Dr. Elena Rostova, DDS, FAGD
              </h3>
              <p className="font-mono text-xs text-muted-foreground tabular-nums">
                Mon, Tue, Thu: 8:30 AM – 5:30 PM
              </p>
              <Link
                href="/contact-appointment/"
                className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book with Dr. Rostova</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Featured Specialist Profile
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground mt-1 mb-3">
                Biography &amp; Clinical Philosophy
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Dr. Elena Rostova earned her Doctor of Dental Surgery degree with honors from Columbia University College of Dental Medicine and completed advanced aesthetic residency training in Zurich. Known for ultra-conservative porcelain veneers and natural smile harmony, she believes the finest dental work is indistinguishable from natural enamel.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-background border border-border">
                <h3 className="font-display text-base font-semibold text-foreground mb-3">
                  Qualifications &amp; Memberships
                </h3>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li>• DDS, Columbia University (Honors)</li>
                  <li>• Fellow, Academy of General Dentistry (FAGD)</li>
                  <li>• Accredited Member, AACD</li>
                  <li>• 14 Years Clinical Experience</li>
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-background border border-border">
                <h3 className="font-display text-base font-semibold text-foreground mb-3">
                  Areas of Expertise
                </h3>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li>• Minimal-Prep Porcelain Veneers</li>
                  <li>• Digital Smile Design (DSD)</li>
                  <li>• Full-Mouth Aesthetic Rehabilitation</li>
                  <li>• Enamel-Safe Clinical Whitening</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Facilities */}
      <section className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Clinical Environment
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Collaborative Care in Private Suites
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              When your treatment spans multiple disciplines—such as orthodontics followed by whitening or veneers—our specialists review your 3D case files together so your timeline stays seamless and predictable.
            </p>
          </div>
          <div className="lg:col-span-6">
            <Image
              src="/images/clinic-treatment-suite.jpg"
              alt="Private dental treatment suite"
              width={1200}
              height={675}
              className="w-full h-auto object-cover rounded-3xl border border-border aspect-video"
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Consult With Our Specialists"
        subtitle="Choose your preferred doctor and appointment time online in under 60 seconds."
      />
    </>
  );
}
