import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = { title: "Studio Gallery — Classmates Gaming Studio", description: "Concept illustrations of the Classmates Gaming Studio space and loadout. Real studio photos will replace these illustrations once approved." };

export default function GalleryPage() {
  return (
    <>
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Studio gallery" title="Inside the studio." copy="Every image here is a concept illustration, labelled as such — to be replaced with genuine studio photographs once approved. Nothing here is presented as the real studio." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 70}>
              <figure className="overflow-hidden rounded-sm border border-navy/15 bg-warmwhite">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <figcaption className="p-4">
                  <p className="text-sm font-medium text-navy">{g.caption}</p>
                  <p className="mt-1 text-xs text-navy/55">Concept illustration — to be replaced with real studio photos.</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
