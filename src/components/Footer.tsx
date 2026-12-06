import Link from "next/link";
import { Phone, MapPin, Instagram, Star, MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import { Wordmark } from "./Nav";

export default function Footer() {
  return (
    <footer className="bg-navy text-warmwhite">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-warmwhite/70">
              Better games. Better company. A social gaming club in Bhayandar East where friends connect, compete and enjoy well-maintained gaming setups.
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-xs tracking-wider text-warmwhite/80">
              <Star className="h-4 w-4 fill-clay text-clay" aria-hidden="true" />
              5.0 on Google — <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-warmwhite">read reviews on Google</a>
            </p>
          </div>
          <div className="md:col-span-3">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["/studio", "The Studio"], ["/gaming", "Gaming"], ["/games", "Game Library"],
                ["/pricing", "Pricing"], ["/squad-booking", "Squad Booking"], ["/gallery", "Gallery"],
                ["/events", "Events"], ["/about", "About"], ["/privacy", "Privacy Policy"],
              ].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-warmwhite/75 hover:text-warmwhite">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Branch 1 — Jesal Park</h3>
            <p className="mt-4 flex gap-2 text-sm leading-relaxed text-warmwhite/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" /> {business.branches[0].address}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-warmwhite/75">
              <Phone className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
              <a href={business.phoneHref} className="hover:text-warmwhite">{business.phoneDisplay}</a>
            </p>
            <p className="mt-3 text-sm text-warmwhite/60">
              Hours: {business.hoursListed} ({business.hoursNote})
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
                <Instagram className="h-3.5 w-3.5" /> {business.instagramHandle}
              </a>
              <a href={business.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-warmwhite/15 pt-6 font-mono text-[0.68rem] tracking-wider text-warmwhite/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Classmates Gaming Studio — Branch 1, Bhayandar East.</span>
          <span>Game on. Together.</span>
        </div>
      </div>
    </footer>
  );
}
