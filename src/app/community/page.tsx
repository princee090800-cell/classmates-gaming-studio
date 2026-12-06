import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Community — Classmates Gaming Studio", description: "The Classmates Gaming Studio community in Bhayandar East. Follow the studio on Instagram for genuine announcements and updates." };

export default function CommunityPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Community" title="The place where players connect." copy="A social gaming club, not a solo grind. The community lives at the studio and on Instagram — this page only ever shows genuine announcements." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Play together", "Squad sessions are the heart of Classmates — friends side by side, sharing the wins and the near-misses."],
            ["Find your next game", "Six titles named in the studio's own posts — and an enquiry box for anything else you want to play."],
            ["Stay in the loop", "Events, offers and announcements appear here and on Instagram only when the studio confirms them."],
          ].map(([t, d]) => (
            <Reveal key={t}>
              <article className="h-full rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-8 text-center">
            <Instagram className="mx-auto h-8 w-8 text-olive" aria-hidden="true" />
            <h2 className="display mt-4 text-3xl font-semibold text-navy">Follow the community</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-navy/65">The studio&apos;s real Instagram is the live community feed. No invented posts or follower counts are shown here — the profile speaks for itself.</p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> {business.instagramHandle}</a>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
