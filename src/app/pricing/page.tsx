"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export default function PricingPage() {
  const [players, setPlayers] = useState(1);
  const [hours, setHours] = useState(5);
  const [pack, setPack] = useState<"5h" | "10h">("5h");

  const rate = pack === "5h" ? 60 : 50;
  const blockHours = pack === "5h" ? 5 : 10;
  const total = rate * blockHours * players;
  const isBlock = hours === blockHours;

  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing & packages" title="Your session. Your way." copy="Rates shown are those advertised on the studio's Instagram — confirm current rates with the studio. No fake discounts, no false urgency, no invented savings." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { t: "PC Combo — 5 Hours", p: "₹60", u: "per hour", d: "5-hour PC session block. Advertised rate — confirm with the studio." },
            { t: "PC Combo — 10 Hours", p: "₹50", u: "per hour", d: "10-hour PC session block. Advertised rate — confirm with the studio." },
            { t: "Play 2, Get 30 Free", p: "30 min", u: "free", d: "Play 2 hours, get 30 minutes free — as advertised on the studio's Instagram. Confirm current availability." },
          ].map((c) => (
            <Reveal key={c.t}>
              <article className="relative h-full overflow-hidden rounded-md border-2 border-dashed border-navy/35 bg-warmwhite p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Admit one · Classmates</p>
                <h2 className="display mt-3 text-3xl font-semibold text-navy">{c.t}</h2>
                <p className="mt-3"><span className="font-display text-5xl font-semibold text-navy">{c.p}</span> <span className="font-mono text-xs uppercase tracking-wider text-navy/60">{c.u}</span></p>
                <p className="mt-3 text-sm leading-relaxed text-navy/65">{c.d}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Calculator */}
        <Reveal>
          <div className="mt-12 rounded-sm border border-navy/15 bg-navy p-6 text-warmwhite sm:p-8">
            <div className="flex items-center gap-3">
              <Calculator className="h-6 w-6 text-clay" aria-hidden="true" />
              <h2 className="font-display text-3xl font-semibold uppercase">Session cost calculator</h2>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-warmwhite/70">
              Uses only the advertised PC combo rates (₹60/hour for 5 hours, ₹50/hour for 10 hours). Anything else — single hours, PS5, group packages — shows &ldquo;enquire&rdquo; until the studio confirms a rate.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-warmwhite/60">Package</span>
                <div className="flex gap-2">
                  {(["5h", "10h"] as const).map((p) => (
                    <button key={p} type="button" onClick={() => { setPack(p); setHours(p === "5h" ? 5 : 10); }} aria-pressed={pack === p} className={`flex-1 rounded-sm border px-4 py-3 text-sm font-semibold ${pack === p ? "border-warmwhite bg-warmwhite text-navy" : "border-warmwhite/40 text-warmwhite hover:border-warmwhite"}`}>
                      {p === "5h" ? "5 hours · ₹60/h" : "10 hours · ₹50/h"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="calc-players" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-warmwhite/60">Players</label>
                <select id="calc-players" value={players} onChange={(e) => setPlayers(Number(e.target.value))} className="w-full rounded-sm border border-warmwhite/40 bg-navy px-3.5 py-3 text-sm text-warmwhite">
                  {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} player{n > 1 ? "s" : ""}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="calc-hours" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-warmwhite/60">Hours (match the package for a price)</label>
                <select id="calc-hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full rounded-sm border border-warmwhite/40 bg-navy px-3.5 py-3 text-sm text-warmwhite">
                  {[1, 2, 3, 5, 10].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-6 rounded-sm bg-warmwhite/10 p-5">
              {isBlock ? (
                <>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-warmwhite/60">Estimated cost</p>
                  <p className="mt-1 font-display text-5xl font-semibold">₹{total.toLocaleString("en-IN")}</p>
                  <p className="mt-2 text-sm text-warmwhite/70">₹{rate}/hour × {blockHours} hours × {players} player{players > 1 ? "s" : ""} — advertised rate, subject to confirmation by the studio.</p>
                </>
              ) : (
                <>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-warmwhite/60">Estimated cost</p>
                  <p className="mt-1 font-display text-4xl font-semibold">Enquire for current rates</p>
                  <p className="mt-2 text-sm text-warmwhite/70">The advertised combos cover {blockHours}-hour blocks only. For {hours} hour{hours > 1 ? "s" : ""}, the studio will confirm the rate.</p>
                </>
              )}
            </div>
            <Link href="/booking" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-warmwhite px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-sage">Book with this estimate <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              ["Single-player sessions", "Enquire for current rates."],
              ["Group sessions", "Enquire for current rates — the studio confirms group pricing per session."],
              ["Memberships", "Not confirmed yet — coming soon. Enquire if you want to be told when memberships open."],
              ["PS5 sessions", "Available as advertised on the studio's Instagram. Enquire for current rates."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h3 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-navy/55">All rates on this page are advertised rates from the studio&apos;s Instagram ({business.advertisedOffers.source}). Final pricing is subject to confirmation by the studio.</p>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
