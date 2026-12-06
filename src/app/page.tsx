"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone, Star, Users, Gamepad2, Monitor, Zap } from "lucide-react";
import { business, experiences } from "@/config/business";
import { Reveal, SectionHeading, TrustStrip, FinalCta } from "@/components/Shared";
import HardwareShowcase from "@/components/HardwareShowcase";

const selectorImages: Record<string, { img: string; alt: string }> = {
  pc: { img: "/images/station.webp", alt: "Gaming station with monitor, keyboard and comfortable chair" },
  solo: { img: "/images/hardware-pc.webp", alt: "Gaming PC tower on a warm cream background" },
  squad: { img: "/images/squad.webp", alt: "Friends enjoying a gaming session together" },
  ps5: { img: "/images/duo.webp", alt: "Two friends playing a console game together" },
};

export default function HomePage() {
  const [intro, setIntro] = useState(false);
  const [sel, setSel] = useState("pc");
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("cgs-intro");
    if (!reduced && !seen) {
      setIntro(true);
      sessionStorage.setItem("cgs-intro", "1");
      const t = setTimeout(() => setIntro(false), 1300);
      return () => clearTimeout(t);
    }
  }, []);

  const selExp = experiences.find((e) => e.id === sel) ?? experiences[0];
  const selImg = selectorImages[sel];

  return (
    <>
      {intro && (
        <div className="press-start fixed inset-0 z-[95] flex flex-col items-center justify-center bg-navy" aria-hidden="true">
          <p className="font-display text-5xl font-semibold uppercase tracking-wide text-warmwhite">Classmates</p>
          <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.4em] text-warmwhite/70">Gaming Studio</p>
          <div className="mt-6 flex gap-1.5">
            {[...Array(8)].map((_, i) => <span key={i} className="h-2.5 w-2.5 bg-clay" style={{ opacity: 1 - i * 0.1 }} />)}
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.35em] text-warmwhite">Press Start<span className="blink">_</span></p>
        </div>
      )}

      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div className="pixel-bg absolute inset-x-0 top-0 h-10 opacity-60" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7">
            <p className="eyebrow fade-up text-olive">Player HQ / Bhayandar East</p>
            <h1 className="hero-display mt-4 text-[clamp(3.6rem,11vw,8.5rem)] font-semibold text-navy">
              <span className="mask-line"><span>Game On.</span></span>
              <span className="mask-line"><span className="text-olive">Together.</span></span>
            </h1>
            <p className="fade-up fade-up-d1 mt-5 max-w-lg text-lg leading-relaxed text-navy/75">
              Good setups. Great company. Discover your next gaming experience at Classmates Gaming Studio, Bhayandar East.
            </p>
            <div className="fade-up fade-up-d2 mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="group inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-olive">
                Book Your Session <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/studio" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">
                Explore the Studio
              </Link>
            </div>
            <div className="fade-up fade-up-d3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy/70">
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-clay text-clay" /> 5.0 on Google</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-olive" /> Jesal Park · Indralok</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-olive" /> {business.hoursListed}*</span>
            </div>
            <p className="fade-up fade-up-d3 mt-2 text-xs text-navy/50">* {business.hoursNote}.</p>
          </div>
          <div className="relative lg:col-span-5">
            <div className="hero-img-in relative aspect-[4/5] overflow-hidden rounded-sm border border-navy/15 sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src="/images/hero-peripherals.webp" alt="Gaming keyboard, mouse and headphones arranged on a warm cream surface" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
            <div className="absolute -bottom-4 -left-2 rounded-sm bg-navy px-4 py-3 text-warmwhite shadow-lg sm:-left-6">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-clay">Now at the studio</p>
              <p className="mt-0.5 font-display text-xl font-semibold uppercase">PC Gaming · PS5 · Squads</p>
            </div>
            <div className="absolute -right-2 -top-3 hidden rotate-3 rounded-sm border border-navy/20 bg-warmwhite px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy shadow-sm sm:block" aria-hidden="true">
              P1 — Ready
            </div>
          </div>
        </div>
        <div className="hidden justify-center pb-6 lg:flex" aria-hidden="true">
          <div className="scroll-hint flex flex-col items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-navy/50">Scroll <span>↓</span></div>
        </div>
      </section>

      <TrustStrip />

      {/* EXPERIENCE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="The Classmates Experience" title={<>More than<br />just a game.</>} copy="A social gaming club where friends connect, compete and enjoy well-maintained gaming setups — in a clean, comfortable room, with friendly staff nearby." />
            <ul className="mt-8 space-y-4">
              {[
                ["Well-maintained setups", "Players praise the smooth performance and looked-after equipment in Google reviews."],
                ["Comfortable environment", "Clean, comfortable seating and a welcoming room — built for long sessions."],
                ["Friendly service", "Helpful staff, reasonable pricing, and a room that feels like your squad's own."],
                ["Social by design", "Solo focus or full-squad energy — the studio is built for playing together."],
              ].map(([t, d]) => (
                <Reveal key={t}>
                  <li className="flex gap-4 border-l-2 border-olive pl-4">
                    <div><p className="font-display text-xl font-semibold uppercase text-navy">{t}</p><p className="mt-1 text-sm leading-relaxed text-navy/65">{d}</p></div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-sm border border-navy/15">
                <Image src="/images/lounge.webp" alt="Concept illustration of the bright gaming lounge with a row of gaming stations" width={1200} height={800} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 58vw" />
              </div>
              <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
            </Reveal>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Reveal delay={100}>
                <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/squad.webp" alt="Friends enjoying a gaming session together" width={800} height={600} className="aspect-[4/3] w-full object-cover" sizes="50vw" /></div>
                <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
              </Reveal>
              <Reveal delay={200}>
                <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/duo.webp" alt="Two friends playing a console game together" width={800} height={600} className="aspect-[4/3] w-full object-cover" sizes="50vw" /></div>
                <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SELECTOR */}
      <section className="bg-sage/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Choose your experience" title="How do you want to play?" copy="Three ways in — pick one and book. Console and racing experiences are not confirmed yet, so they stay off the list until the studio verifies them." />
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-navy/15">
                <Image key={selImg.img} src={selImg.img} alt={selImg.alt} fill className="object-cover fade-up" sizes="(max-width: 1024px) 100vw, 58vw" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Experiences">
                {experiences.map((e) => (
                  <button key={e.id} type="button" role="tab" aria-selected={sel === e.id} onClick={() => setSel(e.id)} className={`flex items-center gap-2 rounded-sm border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${sel === e.id ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>
                    {e.id === "pc" && <Monitor className="h-4 w-4" />}{e.id === "solo" && <Zap className="h-4 w-4" />}{e.id === "squad" && <Users className="h-4 w-4" />}{e.id === "ps5" && <Gamepad2 className="h-4 w-4" />}{e.name}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <h3 className="display text-4xl font-semibold text-navy">{selExp.name}</h3>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-olive">{selExp.tagline}</p>
                <p className="mt-3 leading-relaxed text-navy/70">{selExp.description}</p>
                <p className="mt-3 text-sm text-navy/60">{selExp.players}{selExp.note ? ` · ${selExp.note}` : ""}</p>
                <Link href="/booking" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book {selExp.name} <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <p className="mt-6 rounded-sm border border-dashed border-navy/30 bg-warmwhite/70 p-4 text-xs leading-relaxed text-navy/65">
                Coming soon — enquire: racing simulator, additional consoles and memberships. These are not confirmed yet, so they are not bookable here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOADOUT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Signature hardware" title="Meet your loadout." copy="Every station, piece by piece. Specifications shown are those advertised on the studio's Instagram — confirm current specs with the studio." />
        <div className="mt-10"><HardwareShowcase /></div>
      </section>

      {/* GAMES PREVIEW */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Game library preview" title="Find your next game." copy="Titles named in the studio's own posts. Enquire to confirm availability — the catalogue is confirmed by the studio, not assumed." />
            <Link href="/games" className="mb-1 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Browse all games <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {business.games.map((g, i) => (
              <Reveal key={g.title} delay={i * 60}>
                <article className="group flex h-full flex-col justify-between rounded-sm border border-navy/15 bg-warmwhite p-6 transition-colors hover:border-navy">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-olive">{g.genre}</span>
                      <span className="rounded-sm bg-sage px-2 py-1 font-mono text-[0.6rem] font-bold text-navy">{g.age}</span>
                    </div>
                    <h3 className="display mt-3 text-3xl font-semibold text-navy">{g.title}</h3>
                    <p className="mt-1 text-sm text-navy/60">{g.platform} · {g.players}</p>
                  </div>
                  <p className="mt-5 text-xs text-navy/55">Enquire to confirm availability at your session.</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SQUAD */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/squad.webp" alt="Friends enjoying a gaming session together" width={1100} height={750} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
              <p className="mt-2 text-xs text-navy/50">Concept illustration — to be replaced with real studio photos.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Squad gaming" title="Bring your squad." copy="Your squad. Your arena. Request a session together, share the plan with your friends, and let the studio confirm the details. No group capacity is advertised — the studio confirms what works for your group." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/squad-booking" className="inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Plan a Squad Session <Users className="h-4 w-4" /></Link>
              <a href={business.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-cream"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TICKETS */}
      <section className="bg-sage/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing" title="Your session. Your way." copy="Rates below are those advertised on the studio's Instagram — confirm current rates with the studio. Everything else: enquire for current rates." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { t: "PC Combo — 5 Hours", p: "₹60", u: "per hour", d: "5-hour PC session block. Advertised rate — confirm with the studio.", cta: "/pricing" },
              { t: "PC Combo — 10 Hours", p: "₹50", u: "per hour", d: "10-hour PC session block. Advertised rate — confirm with the studio.", cta: "/pricing" },
              { t: "Play 2, Get 30 Free", p: "30 min", u: "free", d: "Play 2 hours, get 30 minutes free — as advertised on the studio's Instagram. Confirm current availability.", cta: "/pricing" },
            ].map((c) => (
              <Reveal key={c.t}>
                <article className="relative h-full overflow-hidden rounded-md border-2 border-dashed border-navy/35 bg-warmwhite p-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Admit one · Classmates</p>
                  <h3 className="display mt-3 text-3xl font-semibold text-navy">{c.t}</h3>
                  <p className="mt-3"><span className="font-display text-5xl font-semibold text-navy">{c.p}</span> <span className="font-mono text-xs uppercase tracking-wider text-navy/60">{c.u}</span></p>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{c.d}</p>
                  <Link href={c.cta} className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">See pricing <ArrowRight className="h-4 w-4" /></Link>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-navy/55">No fake discounts, no false urgency. Final pricing is always subject to confirmation by the studio.</p>
        </div>
      </section>

      {/* COMMUNITY / EVENTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Community & events" title="What's on." copy="Genuine announcements only. No events have been announced yet — when the studio announces one, it will appear here and on Instagram." />
            <div className="mt-8 rounded-sm border border-dashed border-navy/30 bg-cream p-6">
              <p className="font-display text-2xl font-semibold uppercase text-navy">No events announced yet</p>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">No tournaments, prize pools or dates are listed here, because none have been confirmed. Follow the studio on Instagram for the first announcement.</p>
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4"><Instagram className="h-4 w-4" /> Follow {business.instagramHandle}</a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Instagram" title="Off the screen. On the feed." copy="The studio's real Instagram. No invented posts or follower counts — the live profile is the gallery." />
            <div className="mt-8 grid grid-cols-3 gap-3">
              {["/images/hero-peripherals.webp", "/images/squad.webp", "/images/station.webp"].map((src, i) => (
                <a key={src} href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-sm border border-navy/15" aria-label={`Open Classmates Gaming Studio on Instagram (image ${i + 1})`}>
                  <Image src={src} alt="Concept illustration from the studio gallery — see the real posts on Instagram" width={500} height={500} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                  <span className="absolute inset-0 grid place-items-center bg-navy/0 opacity-0 transition-all group-hover:bg-navy/40 group-hover:opacity-100"><Instagram className="h-6 w-6 text-warmwhite" /></span>
                </a>
              ))}
            </div>
            <p className="mt-2 text-xs text-navy/50">Concept illustrations — the studio&apos;s real posts live on Instagram.</p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> Follow on Instagram</a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="eyebrow text-olive">Customer feedback</p>
            <p className="mt-4 flex items-center justify-center gap-2 font-display text-4xl font-semibold text-navy sm:text-5xl">
              <Star className="h-8 w-8 fill-clay text-clay" /> 5.0 on Google
            </p>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-navy/70">
              Players praise the smooth performance, comfortable seating, cleanliness, maintained setups, reasonable pricing and helpful staff. Read the genuine reviews on Google — no testimonials are quoted here without the studio&apos;s approval.
            </p>
            <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Read reviews on Google <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Location & directions" title="Find your player HQ." copy="Two branches in Bhayandar East. Branch 1 is the flagship — Jesal Park." />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {business.branches.map((b) => (
            <Reveal key={b.id}>
              <article className="flex h-full flex-col rounded-sm border border-navy/15 bg-warmwhite p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label} · {b.status}</p>
                <h3 className="display mt-2 text-3xl font-semibold text-navy">{b.shortAddress}</h3>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-navy/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />{b.address}</p>
                <p className="mt-3 text-xs text-navy/55">Source: {b.source}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Get Directions</a>
                  <a href={business.phoneHref} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><Phone className="h-3.5 w-3.5" /> Call</a>
                  <a href={business.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-navy/60">Hours: {business.hoursListed} ({business.hoursNote}).</p>
        <div className="mt-6 overflow-hidden rounded-sm border border-navy/15">
          <iframe title="Map — Classmates Gaming Studio, Jesal Park, Bhayandar East" src="https://www.google.com/maps?q=Classmates+Gaming+Studio+Jesal+Park+Bhayandar+East+401105&output=embed" className="h-[320px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
