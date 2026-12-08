"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { submitForm } from "@/lib/forms";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.currentTarget);
    const { ok } = await submitForm({
      form: "appointment",
      fields: Object.fromEntries(data) as Record<string, string>,
    }).catch(() => ({ ok: false }));
    setStatus(ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div className="p-8 rounded-2xl bg-muted border border-border flex flex-col items-start gap-3">
        <CheckCircle2 className="w-8 h-8 text-secondary" aria-hidden="true" />
        <h3 className="font-display text-2xl font-semibold text-foreground">
          Appointment Request Received
        </h3>
        <p className="text-base text-muted-foreground">
          Thank you! Our patient coordinator will confirm your exact appointment time within 2 business hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-muted border border-border">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-1">
        Request an Appointment
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        Complete the form below and our coordinator will confirm your exact time within 2 business hours.
      </p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-xs font-semibold text-foreground">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Claire Vance"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="text-xs font-semibold text-foreground">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            placeholder="(212) 555-0148"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-xs font-semibold text-foreground">
            Email Address
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 pointer-events-none" aria-hidden="true" />
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="claire@example.com"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-service" className="text-xs font-semibold text-foreground">
            Select Service
          </label>
          <select
            id="contact-service"
            name="service"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
          >
            <option>Complimentary 3D Consultation</option>
            <option>Dental Implants</option>
            <option>Teeth Whitening</option>
            <option>Cosmetic Dentistry &amp; Veneers</option>
            <option>Clear Aligners &amp; Braces</option>
            <option>Teeth Cleaning &amp; Scaling</option>
            <option>Root Canal Treatment</option>
          </select>
        </div>

        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="contact-date" className="text-xs font-semibold text-foreground">
            Preferred Date
          </label>
          <input
            id="contact-date"
            name="preferred_date"
            type="date"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-xs font-semibold text-foreground">
            Message or Notes
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Share any symptoms, preferred doctor, or comfort preferences..."
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:border-secondary focus:ring-2 focus:ring-mint focus:outline-none"
          />
        </div>

        {status === "error" && (
          <p className="sm:col-span-2 text-sm text-destructive font-medium">
            Something went wrong — please email us at{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>{" "}
            or call {site.phoneDisplay}.
          </p>
        )}

        <div className="sm:col-span-2 pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-hover transition-colors disabled:opacity-60"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>{status === "submitting" ? "Sending..." : "Request Appointment"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
