import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy & Patient Rights",
  description:
    "Privacy policy, patient data protection, and website practices for Aurelia Dental Studio in Manhattan, New York.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 flex flex-col gap-6">
        <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
          Legal &amp; Compliance
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last updated: December 8, 2026
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          {site.name} respects your privacy. Information submitted through our appointment request or newsletter forms (such as your name, email address, phone number, and preferred visit details) is used solely to coordinate your dental care and respond to your inquiries.
        </p>
        <h2 className="font-display text-2xl font-semibold text-foreground pt-2">
          Patient Confidentiality &amp; Contact
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          We do not sell or rent personal information to third parties. For questions regarding your records, data deletion, or accessibility accommodations, please contact our studio at{" "}
          <a href={`mailto:${site.email}`} className="text-secondary underline">
            {site.email}
          </a>{" "}
          or call {site.phoneDisplay}.
        </p>
      </div>
    </section>
  );
}
