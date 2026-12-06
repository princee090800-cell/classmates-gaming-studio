"use client";
import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Phone, Ticket } from "lucide-react";
import { business, experiences, bookingMessage, whatsappLink, type ExperienceId } from "@/config/business";

const TIMES = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];
const DURATIONS = ["1 hour", "2 hours", "3 hours", "5 hours", "10 hours"];

function estimateCost(experience: ExperienceId, duration: string, players: number): string | null {
  if (experience !== "pc") return null;
  if (duration === "5 hours") return `₹${60 * 5 * players} (advertised rate ₹60/hour × 5 hours × ${players} player${players > 1 ? "s" : ""})`;
  if (duration === "10 hours") return `₹${50 * 10 * players} (advertised rate ₹50/hour × 10 hours × ${players} player${players > 1 ? "s" : ""})`;
  return null;
}

export default function BookingFlow({ squad = false }: { squad?: boolean }) {
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState<ExperienceId>(squad ? "squad" : "pc");
  const [branch, setBranch] = useState("Branch 1 — Jesal Park");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [duration, setDuration] = useState("2 hours");
  const [players, setPlayers] = useState(squad ? 4 : 1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const expName = experiences.find((e) => e.id === experience)?.name ?? "PC Gaming";
  const cost = estimateCost(experience, duration, players);
  const message = useMemo(
    () => bookingMessage({ branch, experience: expName, date: date || "—", time, duration, players: String(players), cost: cost ?? undefined, name: name || "—" }),
    [branch, expName, date, time, duration, players, cost, name]
  );

  const canNext2 = date !== "" && time !== "";
  const canNext3 = name.trim().length >= 2;

  const field = "w-full rounded-sm border border-navy/25 bg-warmwhite px-3.5 py-3 text-sm text-navy outline-none focus:border-navy";
  const label = "mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/60";
  const chip = (active: boolean) => `rounded-sm border px-3.5 py-2.5 text-sm font-medium transition-colors ${active ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`;

  return (
    <div>
      {/* Stepper */}
      <ol className="mb-8 flex flex-wrap gap-2" aria-label="Booking steps">
        {["Experience", "Session", "Your details", "Review", "Player pass"].map((s, i) => (
          <li key={s} className={`flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${step === i + 1 ? "bg-navy text-warmwhite" : step > i + 1 ? "bg-olive text-warmwhite" : "bg-navy/8 text-navy/60"}`}>
            {step > i + 1 ? <Check className="h-3.5 w-3.5" /> : <span>0{i + 1}</span>} {s}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div>
          <h2 className="display text-3xl font-semibold text-navy">Choose your experience</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {experiences.map((e) => (
              <button key={e.id} type="button" onClick={() => setExperience(e.id)} aria-pressed={experience === e.id} className={`rounded-sm border-2 p-5 text-left transition-colors ${experience === e.id ? "border-navy bg-cream" : "border-navy/15 bg-warmwhite hover:border-navy/40"}`}>
                <span className="flex items-center justify-between">
                  <span className="font-display text-2xl font-semibold uppercase text-navy">{e.name}</span>
                  {experience === e.id && <Check className="h-5 w-5 text-olive" />}
                </span>
                <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-olive">{e.tagline}</span>
                <span className="mt-2 block text-sm leading-relaxed text-navy/70">{e.description}</span>
                <span className="mt-2 block text-xs text-navy/60">{e.players}{e.note ? ` · ${e.note}` : ""}</span>
              </button>
            ))}
          </div>
          <div className="mt-5">
            <label htmlFor="branch" className={label}>Branch</label>
            <select id="branch" value={branch} onChange={(e) => setBranch(e.target.value)} className={field}>
              <option>Branch 1 — Jesal Park</option>
              <option>Branch 2 — Indralok</option>
            </select>
          </div>
          <button type="button" onClick={() => setStep(2)} className="mt-6 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Continue →</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="display text-3xl font-semibold text-navy">Session preferences</h2>
          <p className="mt-2 text-sm text-navy/65">Preferred times only — the studio confirms availability. Listed hours: {business.hoursListed} ({business.hoursNote}).</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className={label}>Preferred date</label>
              <input id="date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="time" className={label}>Preferred start time</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className={field}>
                {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <span className={label} id="dur-label">Session duration</span>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="dur-label">
                {DURATIONS.map((d) => <button key={d} type="button" onClick={() => setDuration(d)} aria-pressed={duration === d} className={chip(duration === d)}>{d}</button>)}
              </div>
            </div>
            <div>
              <span className={label} id="pl-label">Number of players</span>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="pl-label">
                {[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" onClick={() => setPlayers(n)} aria-pressed={players === n} className={chip(players === n)}>{n}</button>)}
                <span className="self-center text-xs text-navy/55">More than 6? Mention it in notes.</span>
              </div>
            </div>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="rounded-sm border border-navy/30 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy">← Back</button>
            <button type="button" onClick={() => { if (!canNext2) { setError("Please choose a preferred date and start time."); return; } setError(""); setStep(3); }} className="rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Continue →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="display text-3xl font-semibold text-navy">Your details</h2>
          <p className="mt-2 text-sm text-navy/65">Only what the studio needs to confirm your enquiry. No account, no payment.</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>Your name *</label>
              <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Sharma" className={field} />
            </div>
            <div>
              <label htmlFor="phone" className={label}>Contact number (optional)</label>
              <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 98XXX XXXXX" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className={label}>Booking notes (optional)</label>
              <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Favourite games, extra players, anything the studio should know…" className={field} />
            </div>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="rounded-sm border border-navy/30 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy">← Back</button>
            <button type="button" onClick={() => { if (!canNext3) { setError("Please enter your name so the studio knows who is enquiring."); return; } setError(""); setStep(4); }} className="rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Review enquiry →</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <h2 className="display text-3xl font-semibold text-navy">Review your enquiry</h2>
          <dl className="mt-5 divide-y divide-navy/10 rounded-sm border border-navy/15 bg-cream">
            {[["Branch", branch], ["Experience", expName], ["Preferred date", date], ["Preferred time", time], ["Duration", duration], ["Players", String(players)], ["Name", name], ...(phone ? [["Contact", phone]] as [string, string][] : []), ...(notes ? [["Notes", notes]] as [string, string][] : []), ["Estimated cost", cost ?? "Enquire for current rates"]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:justify-between">
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">{k}</dt>
                <dd className="text-sm font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          {cost && <p className="mt-3 text-xs leading-relaxed text-navy/60">Estimated cost uses rates advertised on the studio&apos;s Instagram — {business.advertisedOffers.source}. Final pricing is subject to confirmation by the studio.</p>}
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => setStep(3)} className="rounded-sm border border-navy/30 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy">← Back</button>
            <button type="button" onClick={() => setStep(5)} className="rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Get my player pass →</button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div>
          <h2 className="display text-3xl font-semibold text-navy">Your player pass</h2>
          {/* Arcade-ticket style pass */}
          <div className="relative mt-6 overflow-hidden rounded-md border-2 border-dashed border-navy/40 bg-cream">
            <div className="flex flex-col sm:flex-row">
              <div className="flex-1 px-6 py-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-olive">Classmates Gaming Studio</p>
                  <Ticket className="h-5 w-5 text-clay" aria-hidden="true" />
                </div>
                <p className="display mt-2 text-4xl font-semibold uppercase text-navy">{expName}</p>
                <p className="mt-1 font-mono text-xs tracking-wider text-navy/60">{branch}</p>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Date</p><p className="font-medium text-navy">{date}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Time</p><p className="font-medium text-navy">{time}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Duration</p><p className="font-medium text-navy">{duration}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Players</p><p className="font-medium text-navy">{players}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Player</p><p className="font-medium text-navy">{name}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Est. cost</p><p className="font-medium text-navy">{cost ?? "Enquire"}</p></div>
                </div>
              </div>
              <div className="flex items-center justify-center border-t-2 border-dashed border-navy/40 bg-navy px-6 py-5 sm:border-l-2 sm:border-t-0">
                <p className="text-center font-display text-xl font-semibold uppercase leading-tight text-warmwhite sm:[writing-mode:vertical-rl]">Booking request<br />— not confirmed —</p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy/65">
            This is an enquiry, not a confirmed booking. Send it to the studio on WhatsApp — they will confirm availability and pricing. Nothing has been sent yet.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-olive px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-oliveDeep">
              <MessageCircle className="h-4 w-4" /> Send on WhatsApp
            </a>
            <a href={business.phoneHref} className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-navy/30 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">
              <Phone className="h-4 w-4" /> Call {business.phoneDisplay}
            </a>
            <button type="button" onClick={() => { navigator.clipboard.writeText(message).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }); }} className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-navy/30 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">
              <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy summary"}
            </button>
          </div>
          <button type="button" onClick={() => { setStep(1); }} className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-navy/60 underline underline-offset-4 hover:text-navy">Start a new enquiry</button>
        </div>
      )}
    </div>
  );
}
