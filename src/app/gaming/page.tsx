import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Monitor, Users, Zap, Gamepad2 } from "lucide-react";
import { experiences } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Gaming Experiences — Classmates Gaming Studio", description: "PC gaming, solo sessions, squad gaming and PS5 sessions at Classmates Gaming Studio, Bhayandar East. Racing simulator and memberships coming soon — enquire." };

const icons: Record<string, typeof Monitor> = { pc: Monitor, solo: Zap, squad: Users, ps5: Gamepad2 };

export default function GamingPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Gaming experiences" title="Pick your arena." copy="Four ways to play today. Everything else — racing simulator, extra consoles, memberships — is coming soon and stays off the booking list until the studio confirms it." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {experiences.map((e) => {
            const Icon = icons[e.id] ?? Monitor;
            return (
              <Reveal key={e.id}>
                <article className="flex h-full flex-col rounded-sm border border-navy/15 bg-warmwhite p-7">
                  <Icon className="h-7 w-7 text-olive" aria-hidden="true" />
                  <h2 className="display mt-4 text-4xl font-semibold text-navy">{e.name}</h2>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-olive">{e.tagline}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-navy/70">{e.description}</p>
                  <p className="mt-3 text-sm text-navy/60">{e.players}{e.note ? ` · ${e.note}` : ""}</p>
                  <Link href="/booking" className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Book {e.name} <ArrowRight className="h-4 w-4" /></Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <div className="mt-10 overflow-hidden rounded-sm border border-navy/15"><Image src="/images/station.webp" alt="Concept illustration of a complete gaming station" width={1400} height={800} className="aspect-[16/9] w-full object-cover" sizes="100vw" /></div>
          <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
        </Reveal>
        <Reveal>
          <div className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-6">
            <h2 className="font-display text-2xl font-semibold uppercase text-navy">Coming soon — enquire</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">Racing simulator, additional consoles beyond PS5, memberships and the exact number of gaming stations are not confirmed yet. Ask the studio on WhatsApp and they will tell you what is available now.</p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Contact the studio <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
