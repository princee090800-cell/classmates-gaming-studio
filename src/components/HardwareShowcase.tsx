"use client";
import { useState } from "react";
import Image from "next/image";
import { business } from "@/config/business";

const steps = [
  { n: "01", name: "The Gaming PC", img: "/images/hardware-pc.webp", alt: "Gaming PC tower with a clean glass side panel on a warm cream background", note: "Advertised setup: AMD Ryzen 9600X · RTX 5060 · 16GB DDR5 · 1TB NVMe SSD. As advertised on the studio's Instagram — confirm current specs with the studio." },
  { n: "02", name: "The Monitor", img: "/images/hardware-monitor.webp", alt: "Slim modern gaming monitor with thin bezels", note: "Advertised setup: 180Hz monitor. As advertised on the studio's Instagram — confirm current specs with the studio." },
  { n: "03", name: "The Keyboard", img: "/images/hardware-keyboard.webp", alt: "Mechanical keyboard with olive and cream keycaps", note: "Mechanical keyboards at every station — well-maintained, per Google reviews." },
  { n: "04", name: "The Gaming Mouse", img: "/images/hardware-mouse.webp", alt: "Ergonomic gaming mouse in deep navy on a sage mousepad", note: "Responsive, comfortable mice — part of the maintained setup players praise in reviews." },
  { n: "05", name: "The Headset", img: "/images/hardware-headset.webp", alt: "Over-ear gaming headphones on a wooden stand", note: "Headsets for focused play — hear the game, not the room." },
  { n: "06", name: "The Complete Setup", img: "/images/station.webp", alt: "Complete gaming station with monitor, keyboard, mouse and comfortable chair", note: "Everything together: a clean, comfortable station, ready when you sit down." },
];

export default function HardwareShowcase() {
  const [active, setActive] = useState(0);
  const s = steps[active];
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="relative lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-navy/15 bg-cream">
          <Image key={s.img} src={s.img} alt={s.alt} fill className="object-cover fade-up" sizes="(max-width: 1024px) 100vw, 58vw" />
          <span className="absolute left-4 top-4 rounded-sm bg-navy px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">{s.n} / 06</span>
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 800 600" fill="none" aria-hidden="true">
            <path className="draw-line" d="M40 60 H180 M40 60 V140" stroke="#18283D" strokeWidth="1.5" />
            <circle cx="40" cy="60" r="4" fill="#B88C76" />
          </svg>
        </div>
        <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Hardware steps">
          {steps.map((st, i) => (
            <button key={st.n} type="button" role="tab" aria-selected={active === i} aria-label={st.name} onClick={() => setActive(i)} className={`h-1.5 flex-1 rounded-full transition-colors ${active === i ? "bg-navy" : "bg-navy/15 hover:bg-navy/30"}`} />
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-1">
          {steps.map((st, i) => (
            <button key={st.n} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`flex items-baseline gap-4 border-b border-navy/10 px-2 py-3.5 text-left transition-colors ${active === i ? "bg-cream" : "hover:bg-cream/60"}`}>
              <span className={`font-mono text-xs font-bold ${active === i ? "text-clay" : "text-navy/40"}`}>{st.n}</span>
              <span className={`font-display text-2xl font-semibold uppercase leading-none ${active === i ? "text-navy" : "text-navy/55"}`}>{st.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-navy/70">{s.note}</p>
        <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/50">
          Hardware shown is illustrative. {business.advertisedSpecs.source} — confirm current specs with the studio.
        </p>
      </div>
    </div>
  );
}
