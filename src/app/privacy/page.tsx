import type { Metadata } from "next";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/Shared";

export const metadata: Metadata = { title: "Privacy Policy — Classmates Gaming Studio", description: "Privacy policy for the Classmates Gaming Studio website: what booking enquiry information is collected and how it is used." };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading eyebrow="Privacy policy" title="Your information, handled simply." copy="Last updated: December 2026." />
      <div className="mt-10 space-y-8 text-base leading-relaxed text-navy/75">
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">What we collect</h2>
          <p className="mt-2">When you make a booking enquiry on this website, you provide only what you type into the form: your name, an optional contact number, your preferred session details (experience, date, time, duration, number of players) and any notes you add. No account is created and no payment information is collected.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">How enquiries are sent</h2>
          <p className="mt-2">This website does not store your enquiry on a server. When you choose &ldquo;Send on WhatsApp&rdquo;, your browser opens WhatsApp with a prefilled message addressed to the studio at {business.phoneDisplay}. Nothing is sent until you press send in WhatsApp. If you choose to call instead, your phone dials the studio directly.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">What we do not do</h2>
          <p className="mt-2">We do not run analytics that identify you, we do not sell or share enquiry details with third parties, and we do not collect payment information. Links to Google Maps, Google reviews and Instagram take you to those services, which have their own privacy policies.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">Questions</h2>
          <p className="mt-2">For any question about your enquiry or your information, contact the studio directly at <a href={business.phoneHref} className="underline underline-offset-4 text-navy">{business.phoneDisplay}</a>.</p>
        </section>
      </div>
    </section>
  );
}
