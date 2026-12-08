import Link from "next/link";
import { Calendar, Phone } from "lucide-react";
import { site } from "@/lib/site";

type CtaBannerProps = {
  title: string;
  subtitle: string;
  showPhone?: boolean;
};

export function CtaBanner({ title, subtitle, showPhone = false }: CtaBannerProps) {
  return (
    <section className="bg-primary text-primary-foreground py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-2">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-sky/90">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href="/contact-appointment/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-secondary text-secondary-foreground text-[15px] font-semibold hover:bg-mint hover:text-mint-foreground transition-colors"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
          {showPhone && (
            <a
              href={`tel:${site.phone}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-border/40 text-white font-mono text-sm tabular-nums hover:bg-primary-hover transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{site.phoneDisplay}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
