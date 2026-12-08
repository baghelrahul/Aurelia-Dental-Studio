import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Book an Appointment in Manhattan",
  description:
    "Request an appointment online at Aurelia Dental Studio, 420 Madison Ave, Suite 800, New York. Same-week consultations and emergency dental slots available.",
};

export default function ContactAppointmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sky py-12 lg:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Concierge Scheduling
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-foreground mt-1 mb-3 max-w-3xl">
            Book Your Visit at Aurelia Dental Studio
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Request an appointment online or reach our patient concierge directly. Same-week consultations and emergency care slots are available.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-background py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-1">
            <Phone className="w-5 h-5 text-secondary mb-1" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-foreground">Phone</h2>
            <a href={`tel:${site.phone}`} className="font-mono text-sm text-muted-foreground tabular-nums hover:text-primary">
              {site.phoneDisplay}
            </a>
          </div>
          <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-1">
            <Mail className="w-5 h-5 text-secondary mb-1" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-foreground">Email</h2>
            <a href={`mailto:${site.email}`} className="text-sm text-muted-foreground hover:text-primary">
              {site.email}
            </a>
          </div>
          <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-1">
            <MapPin className="w-5 h-5 text-secondary mb-1" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-foreground">Address</h2>
            <p className="text-sm text-muted-foreground">
              {site.address.street}, {site.address.region}
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col gap-1">
            <Clock className="w-5 h-5 text-secondary mb-1" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-foreground">Working Hours</h2>
            <p className="text-sm text-muted-foreground tabular-nums">
              Mon–Sat: 8:00 AM – 7:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form + Sidebar */}
      <section id="booking-form" className="bg-background py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl bg-sky border border-border p-8 flex flex-col items-center justify-center text-center min-h-[260px]">
              <MapPin className="w-10 h-10 text-secondary mb-3" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                420 Madison Avenue, Suite 800
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Midtown Manhattan • Two blocks from Grand Central Terminal
              </p>
              <span className="px-3.5 py-1.5 rounded-full bg-background border border-border font-mono text-xs text-primary">
                40.7570° N, 73.9765° W
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-muted border border-border">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                Studio Opening Hours
              </h3>
              <div className="flex flex-col gap-2.5 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Monday – Thursday</span>
                  <span className="font-mono text-foreground tabular-nums">8:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Friday</span>
                  <span className="font-mono text-foreground tabular-nums">8:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-mono text-foreground tabular-nums">9:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-mono text-secondary">Emergency On-Call</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-primary text-primary-foreground">
              <h3 className="font-display text-xl font-semibold text-white mb-1">
                Urgent Dental Emergency?
              </h3>
              <p className="text-sm text-sky/90 mb-4">
                We reserve same-day slots for severe toothache, broken restorations, or dental trauma.
              </p>
              <a
                href={`tel:${site.emergencyPhone}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground font-mono text-sm tabular-nums hover:bg-mint hover:text-mint-foreground transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{site.emergencyPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-muted py-14 border-t border-border">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-8 text-center">
            Booking &amp; Visit FAQs
          </h2>
          <div className="flex flex-col gap-4">
            <details className="rounded-2xl bg-background border border-border p-6">
              <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                What should I bring to my first appointment?
              </summary>
              <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                Please bring a photo ID, dental insurance card (if applicable), and any recent X-rays taken within the last 6 months.
              </p>
            </details>
            <details className="rounded-2xl bg-background border border-border p-6">
              <summary className="cursor-pointer font-display text-lg font-semibold text-foreground">
                What is your cancellation or rescheduling policy?
              </summary>
              <p className="pt-3 text-[15px] text-muted-foreground leading-relaxed">
                We kindly ask for 24 hours notice to reschedule your reserved studio time without any fee.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
