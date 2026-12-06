"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, MessageCircle } from "lucide-react";
import { business, whatsappLink } from "@/config/business";
import { Reveal, SectionHeading } from "@/components/Shared";

type Game = (typeof business.games)[number];

export default function GamesPage() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [age, setAge] = useState("All");
  const [selected, setSelected] = useState<Game | null>(null);
  const [enquiry, setEnquiry] = useState("");

  const genres = ["All", ...Array.from(new Set(business.games.map((g) => g.genre)))];
  const platforms = ["All", ...Array.from(new Set(business.games.map((g) => g.platform)))];
  const ages = ["All", ...Array.from(new Set(business.games.map((g) => g.age)))];

  const filtered = useMemo(
    () =>
      business.games.filter(
        (g) =>
          g.title.toLowerCase().includes(q.toLowerCase()) &&
          (genre === "All" || g.genre === genre) &&
          (platform === "All" || g.platform === platform) &&
          (age === "All" || g.age === age)
      ),
    [q, genre, platform, age]
  );

  const chip = (active: boolean) => `rounded-full border px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] ${active ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`;

  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Game library" title="Find your next game." copy="Only titles named in the studio's own posts are listed. Availability is confirmed by enquiry — no title is claimed as installed until the studio says so." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Search games</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by game title…" className="w-full rounded-sm border border-navy/25 bg-warmwhite py-3 pl-10 pr-4 text-sm text-navy outline-none focus:border-navy" />
          </label>
          <div className="flex flex-wrap gap-2">
            <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="Filter by genre" className="rounded-sm border border-navy/25 bg-warmwhite px-3 py-2 text-sm text-navy">{genres.map((g) => <option key={g}>{g}</option>)}</select>
            <select value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filter by platform" className="rounded-sm border border-navy/25 bg-warmwhite px-3 py-2 text-sm text-navy">{platforms.map((p) => <option key={p}>{p}</option>)}</select>
            <select value={age} onChange={(e) => setAge(e.target.value)} aria-label="Filter by age rating" className="rounded-sm border border-navy/25 bg-warmwhite px-3 py-2 text-sm text-navy">{ages.map((a) => <option key={a}>{a}</option>)}</select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-8 text-center">
            <p className="font-display text-2xl font-semibold uppercase text-navy">No games match that search</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-navy/65">Try a different title or clear the filters. Looking for a game that isn&apos;t listed? Enquire — the studio will confirm whether it is available.</p>
            <button type="button" onClick={() => { setQ(""); setGenre("All"); setPlatform("All"); setAge("All"); }} className="mt-4 rounded-sm bg-navy px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite">Clear filters</button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((g, i) => (
              <Reveal key={g.title} delay={i * 50}>
                <article className="flex h-full flex-col justify-between rounded-sm border border-navy/15 bg-warmwhite p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-olive">{g.genre}</span>
                      <span className="rounded-sm bg-sage px-2 py-1 font-mono text-[0.6rem] font-bold text-navy">{g.age}</span>
                    </div>
                    <h2 className="display mt-3 text-3xl font-semibold text-navy">{g.title}</h2>
                    <p className="mt-1 text-sm text-navy/60">{g.platform} · {g.players}</p>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button type="button" onClick={() => setSelected(g)} className="flex-1 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy hover:bg-cream">Details</button>
                    <Link href="/booking" className="flex-1 rounded-sm bg-navy px-4 py-2.5 text-center font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-warmwhite hover:bg-olive">Book to play</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Game availability enquiry */}
        <Reveal>
          <div className="mt-12 rounded-sm border border-navy/15 bg-cream p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold uppercase text-navy">Looking for a different game?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">Tell the studio which title you want to play. They will confirm whether it is available at your session — this site never assumes a catalogue.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input type="text" value={enquiry} onChange={(e) => setEnquiry(e.target.value)} placeholder="e.g. Rocket League, Fortnite…" aria-label="Game title to enquire about" className="flex-1 rounded-sm border border-navy/25 bg-warmwhite px-3.5 py-3 text-sm text-navy outline-none focus:border-navy" />
              <a href={whatsappLink(`Hello Classmates Gaming Studio, is the game "${enquiry || "[game title]"}" available to play at your studio? Please let me know.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm bg-olive px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-oliveDeep"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </section>

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/60 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={`${selected.title} details`} onClick={() => setSelected(null)}>
          <div className="w-full max-w-md rounded-sm bg-warmwhite p-7 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-olive">{selected.genre}</p>
                <h2 className="display mt-1 text-4xl font-semibold text-navy">{selected.title}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close details" className="grid h-10 w-10 place-items-center rounded-sm border border-navy/20 text-navy"><X className="h-5 w-5" /></button>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between border-b border-navy/10 pb-3"><dt className="text-navy/55">Platform</dt><dd className="font-medium text-navy">{selected.platform}</dd></div>
              <div className="flex justify-between border-b border-navy/10 pb-3"><dt className="text-navy/55">Players</dt><dd className="font-medium text-navy">{selected.players}</dd></div>
              <div className="flex justify-between border-b border-navy/10 pb-3"><dt className="text-navy/55">Age rating</dt><dd className="font-medium text-navy">{selected.age}</dd></div>
              <div className="flex justify-between"><dt className="text-navy/55">Availability</dt><dd className="font-medium text-navy">Enquire to confirm</dd></div>
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-navy/60">This title was named in the studio&apos;s own posts. The studio confirms whether it is installed and available for your session.</p>
            <Link href="/booking" className="mt-5 flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Book a session <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      )}
    </>
  );
}
