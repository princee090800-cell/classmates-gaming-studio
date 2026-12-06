import type { Metadata } from "next";
import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Contact & Location — Classmates Gaming Studio", description: "Contact Classmates Gaming Studio, Bhayandar East: call +91 86551 66496, WhatsApp, or visit Branch 1 in Jesal Park or Branch 2 in Indralok." };

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Contact & location" title="Talk to the studio." copy="Call, WhatsApp, or walk in. The studio confirms availability, pricing and game availability directly." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal>
            <a href={business.phoneHref} className="block h-full rounded-sm border border-navy/15 bg-warmwhite p-6 hover:border-navy">
              <Phone className="h-6 w-6 text-olive" aria-hidden="true" />
              <h2 className="display mt-3 text-2xl font-semibold uppercase text-navy">Call the Studio</h2>
              <p className="mt-1 font-medium text-navy">{business.phoneDisplay}</p>
              <p className="mt-1 text-sm text-navy/60">Fastest way to confirm availability.</p>
            </a>
          </Reveal>
          <Reveal delay={80}>
            <a href={business.whatsappBase} target="_blank" rel="noopener noreferrer" className="block h-full rounded-sm border border-navy/15 bg-warmwhite p-6 hover:border-navy">
              <MessageCircle className="h-6 w-6 text-olive" aria-hidden="true" />
              <h2 className="display mt-3 text-2xl font-semibold uppercase text-navy">WhatsApp Enquiry</h2>
              <p className="mt-1 font-medium text-navy">{business.phoneDisplay}</p>
              <p className="mt-1 text-sm text-navy/60">Send a booking enquiry with a prefilled message. Please confirm with the studio that this number accepts WhatsApp messages.</p>
            </a>
          </Reveal>
          <Reveal delay={160}>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="block h-full rounded-sm border border-navy/15 bg-warmwhite p-6 hover:border-navy">
              <Instagram className="h-6 w-6 text-olive" aria-hidden="true" />
              <h2 className="display mt-3 text-2xl font-semibold uppercase text-navy">Instagram</h2>
              <p className="mt-1 font-medium text-navy">{business.instagramHandle}</p>
              <p className="mt-1 text-sm text-navy/60">Offers, announcements and the live feed.</p>
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {business.branches.map((b) => (
            <Reveal key={b.id}>
              <article className="h-full rounded-sm border border-navy/15 bg-warmwhite p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label} · {b.status}</p>
                <h2 className="display mt-2 text-3xl font-semibold text-navy">{b.shortAddress}</h2>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-navy/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />{b.address}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-navy/70"><Clock className="h-4 w-4 shrink-0 text-olive" /> {business.hoursListed} ({business.hoursNote})</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Get Directions</a>
                  <a href={business.phoneHref} className="rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">Call</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 overflow-hidden rounded-sm border border-navy/15">
            <iframe title="Map — Classmates Gaming Studio, Jesal Park, Bhayandar East" src="https://www.google.com/maps?q=Classmates+Gaming+Studio+Jesal+Park+Bhayandar+East+401105&output=embed" className="h-[360px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="mt-2 text-xs text-navy/50">Map loads from Google Maps. For live directions, use the Get Directions button above.</p>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
