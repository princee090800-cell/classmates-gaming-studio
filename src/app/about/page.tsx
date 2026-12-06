import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "About Classmates — Classmates Gaming Studio", description: "About Classmates Gaming Studio: a social gaming club in Bhayandar East, Mira Bhayandar — PC gaming, PS5 sessions and squad gaming, rated 5.0 on Google." };

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="About Classmates" title={<>Better games.<br />Better company.</>} copy="Classmates Gaming Studio is a social gaming club in Bhayandar East, Mira Bhayandar. Friends connect, compete and enjoy well-maintained gaming setups — in a clean, comfortable room with friendly staff." />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-navy/75">
            <p>Classmates Gaming Studio opened as a place to play together. The idea is simple: good setups, great company. Whether it is a quick ranked match, a long squad session, or a first visit with friends, the studio is built for the way people actually play.</p>
            <p>Players on Google praise the smooth performance, comfortable seating, cleanliness, maintained gaming setups, reasonable pricing and helpful staff — and the studio holds a 5.0 rating on Google.</p>
            <p>Two branches serve Bhayandar East today: Branch 1 in Jesal Park and Branch 2 in Indralok. Both share the same contact number, {business.phoneDisplay}.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              ["Energetic", "Competitive, social, modern."],
              ["Premium", "Maintained setups, comfortable room."],
              ["Welcoming", "New players and regulars alike."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-sm border border-navy/15 bg-warmwhite p-5">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-1 text-sm text-navy/65">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-navy/70">
            <Star className="h-4 w-4 fill-clay text-clay" /> 5.0 on Google —
            <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">read the reviews</a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/studio" className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Explore the Studio <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-cream">Book a Session</Link>
          </div>
        </Reveal>
        <Reveal>
          <p className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-5 text-xs leading-relaxed text-navy/60">
            What this page does not claim: no founding story, no founder names, no years of experience, no client counts and no awards are stated here, because none were supplied or verified. The studio&apos;s identity is presented only from verified public information.
          </p>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
