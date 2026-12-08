import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-sky py-24 px-6 border-b border-border">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-mint text-mint-foreground text-xs font-semibold uppercase tracking-wider">
          404 — Page Not Found
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl">
          The page you are looking for may have moved. Return to our studio homepage or book an appointment with our Manhattan specialists.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact-appointment/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-background text-primary border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
