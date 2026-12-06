import type { Metadata } from "next";
import Link from "next/link";
import BookingFlow from "@/components/BookingFlow";
import { SectionHeading } from "@/components/Shared";

export const metadata: Metadata = { title: "Squad Booking — Group Gaming | Classmates Gaming Studio", description: "Plan a group gaming session at Classmates Gaming Studio, Bhayandar East. Pick your squad size, date and time, and share the enquiry with your friends." };

export default function SquadBookingPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading eyebrow="Squad booking" title="Bring your squad." copy="Plan a session for your whole group. The enquiry summary can be copied and shared with your friends — and the studio confirms what works for your group. No group capacity is advertised, because it is confirmed per session." />
      <div className="mt-10 rounded-sm border border-navy/15 bg-warmwhite p-5 sm:p-8">
        <BookingFlow squad />
      </div>
      <p className="mt-6 text-xs leading-relaxed text-navy/55">
        Group availability and adjacent seating are not guaranteed by this form — the studio confirms them when they reply. See the <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
      </p>
    </section>
  );
}
