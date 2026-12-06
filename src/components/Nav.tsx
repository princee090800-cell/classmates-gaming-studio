"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { business } from "@/config/business";

const links = [
  { href: "/studio", label: "The Studio" },
  { href: "/gaming", label: "Gaming" },
  { href: "/games", label: "Game Library" },
  { href: "/pricing", label: "Pricing" },
  { href: "/community", label: "Community" },
];

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Classmates Gaming Studio — home">
      <span className={`grid h-9 w-9 place-items-center rounded-sm ${light ? "bg-warmwhite text-navy" : "bg-navy text-warmwhite"}`} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <rect x="2" y="2" width="4" height="4" /><rect x="8" y="2" width="4" height="4" />
          <rect x="14" y="2" width="4" height="4" /><rect x="2" y="8" width="4" height="4" />
          <rect x="14" y="8" width="4" height="4" /><rect x="2" y="14" width="4" height="4" />
          <rect x="8" y="14" width="4" height="4" /><rect x="14" y="14" width="4" height="4" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-semibold uppercase tracking-wide ${light ? "text-warmwhite" : "text-navy"}`}>Classmates</span>
        <span className={`block font-mono text-[0.58rem] uppercase tracking-[0.32em] ${light ? "text-warmwhite/70" : "text-olive"}`}>Gaming Studio</span>
      </span>
    </Link>
  );
}

// Mobile menu is rendered OUTSIDE the <header> as a fixed full-screen solid
// panel (z-90, no backdrop-blur) — lesson from MegaGamerz: a menu inside the
// header with backdrop-blur lets hero text show through.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open ]);

  return (
    <>
      <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? "border-navy/15 bg-cream/95 shadow-[0_2px_20px_rgba(24,40,61,0.08)]" : "border-navy/10 bg-cream"}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Wordmark />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`group relative font-mono text-[0.72rem] uppercase tracking-[0.18em] ${pathname === l.href ? "text-navy" : "text-navy/70 hover:text-navy"}`}>
                {l.label}
                <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-olive transition-all duration-300 ${pathname === l.href ? "w-full" : "w-0 group-hover:w-full"}`} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={business.phoneHref} className="hidden items-center gap-1.5 font-mono text-[0.72rem] tracking-wider text-navy/70 hover:text-navy md:flex" aria-label="Call the studio">
              <Phone className="h-3.5 w-3.5" /> {business.phoneDisplay}
            </a>
            <Link href="/booking" className="hidden items-center gap-2 rounded-sm bg-navy px-4 py-2.5 font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-olive sm:inline-flex">
              Book a Session <span aria-hidden="true">→</span>
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-sm border border-navy/20 text-navy lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[90] flex flex-col bg-navy" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between px-4 sm:px-6">
            <Wordmark light />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-sm border border-warmwhite/30 text-warmwhite">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Mobile">
            {[{ href: "/", label: "Home" }, ...links, { href: "/pricing", label: "Pricing" }, { href: "/squad-booking", label: "Squad Booking" }, { href: "/gallery", label: "Gallery" }, { href: "/contact", label: "Contact" }].map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="fade-up border-b border-warmwhite/10 py-3 font-display text-4xl font-semibold uppercase text-warmwhite" style={{ animationDelay: `${0.05 * i}s` }}>
                <span className="mr-3 font-mono text-xs text-clay">0{i + 1}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3 px-6 pb-8">
            <Link href="/booking" onClick={() => setOpen(false)} className="flex-1 rounded-sm bg-warmwhite py-3.5 text-center font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy">Book a Session</Link>
            <a href={business.whatsappBase} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-sm border border-warmwhite/40 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
