import type { Metadata } from "next";
import { CalendarX, Instagram } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Events & Tournaments — Classmates Gaming Studio", description: "Events and tournaments at Classmates Gaming Studio, Bhayandar East. No events are announced yet — check Instagram for the first announcement." };

export default function EventsPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Events & tournaments" title="What's on." copy="Genuine announcements only. This page stays empty until the studio confirms a real event." />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-sm border border-dashed border-navy/30 bg-cream p-8 text-center sm:p-12">
            <CalendarX className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
            <h2 className="display mt-5 text-4xl font-semibold text-navy">No events announced yet</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-navy/65">
              No tournaments, prize pools, sponsors or dates are listed here, because none have been confirmed. When the studio announces an event, it will appear here with real details — and on Instagram first.
            </p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> Check Instagram for announcements</a>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
