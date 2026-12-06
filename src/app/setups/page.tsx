import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";
import HardwareShowcase from "@/components/HardwareShowcase";

export const metadata: Metadata = { title: "Gaming Hardware — Classmates Gaming Studio", description: "Meet your loadout: the gaming PC, monitor, keyboard, mouse, headset and full setup at Classmates Gaming Studio, Bhayandar East." };

export default function SetupsPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Gaming hardware" title="Meet your loadout." copy="Every station, piece by piece. Only the specifications advertised on the studio's Instagram are named here — nothing is invented." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <HardwareShowcase />
        <Reveal>
          <div className="mt-12 rounded-sm border border-navy/15 bg-cream p-6">
            <h2 className="font-display text-2xl font-semibold uppercase text-navy">Advertised PC specifications</h2>
            <p className="mt-1 text-xs text-navy/55">{business.advertisedSpecs.source} — confirm current specs with the studio.</p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["Processor", business.advertisedSpecs.cpu],
                ["Graphics", business.advertisedSpecs.gpu],
                ["Memory", business.advertisedSpecs.ram],
                ["Storage", business.advertisedSpecs.storage],
                ["Display", business.advertisedSpecs.monitor],
              ].map(([k, v]) => (
                <div key={k} className="rounded-sm border border-navy/10 bg-warmwhite p-4">
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-olive">{k}</dt>
                  <dd className="mt-1.5 font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-navy/55">No FPS benchmarks, refresh-rate claims beyond the advertised 180Hz monitor, or other performance figures are stated here — those have not been verified.</p>
            <Link href="/booking" className="mt-5 inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book a PC Session <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
