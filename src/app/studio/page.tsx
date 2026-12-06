import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "The Gaming Studio — Classmates Gaming Studio, Bhayandar East", description: "Inside Classmates Gaming Studio, Bhayandar East: well-maintained PC setups, comfortable seating, friendly staff and two branches in Jesal Park and Indralok." };

export default function StudioPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The Studio · Branch 1" title={<>A room built<br />for playing together.</>} copy="Classmates Gaming Studio is a social gaming club in Bhayandar East — well-maintained setups, a comfortable room, and staff who actually help. Rated 5.0 on Google." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/lounge.webp" alt="Concept illustration of the bright gaming lounge" width={1200} height={800} className="aspect-[3/2] w-full object-cover" sizes="(max-width:1024px) 100vw, 58vw" /></div>
            <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
          </Reveal>
          <div className="lg:col-span-5">
            {[
              ["Clean & comfortable", "Players consistently mention cleanliness and comfortable seating in Google reviews."],
              ["Maintained setups", "Smooth performance on well-looked-after equipment — the detail players notice first."],
              ["Reasonable pricing", "Combo rates advertised on the studio's Instagram; confirm current rates before you book."],
              ["Helpful staff", "Friendly service that keeps sessions running without friction."],
            ].map(([t, d]) => (
              <Reveal key={t}><div className="border-b border-navy/10 py-5"><h3 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h3><p className="mt-1 text-sm leading-relaxed text-navy/65">{d}</p></div></Reveal>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {business.branches.map((b) => (
            <Reveal key={b.id}>
              <article className="rounded-sm border border-navy/15 bg-cream p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label}</p>
                <h3 className="display mt-2 text-3xl font-semibold text-navy">{b.shortAddress}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">{b.address}</p>
                <p className="mt-2 text-xs text-navy/55">Hours: {business.hoursListed} ({business.hoursNote})</p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Visit & directions <ArrowRight className="h-4 w-4" /></Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-navy/70">
            <Star className="h-4 w-4 fill-clay text-clay" /> 5.0 on Google —
            <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">read the reviews</a>
            <span className="text-navy/50">·</span>
            <Link href="/booking" className="underline underline-offset-4">Book a session →</Link>
          </p>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
