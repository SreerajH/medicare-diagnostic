"use client";

import Image from "next/image";
import { clinic } from "@/lib/clinic";
import Waveform from "./Waveform";
import Stars from "./Stars";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-bone pt-28 pb-16 md:pt-36 md:pb-24">
      {/* signature waveform running across the hero band */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 h-28 -translate-y-1/2 opacity-70 md:h-36">
        <Waveform variant="hero" className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              <span lang="mr" className="font-deva tracking-normal text-ink/55">
                {clinic.shortNameDev}
              </span>
              · {clinic.area}
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-pine sm:text-5xl md:text-[3.3rem]">
              Mumbai&apos;s neighbourhood
              <br />
              heart &amp; imaging centre
              <br />
              <span className="text-brass">for over a decade.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
              In the heart of Girgaon: 2D Echo, Sonography, Colour Doppler and
              Digital X-Ray, read with care and reported the same visit.
            </p>

            {/* trust strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/70">
              <span className="inline-flex items-center gap-1.5 font-semibold text-pine">
                <Stars count={5} size={15} className="text-brass" />
                {clinic.rating}
              </span>
              <span className="text-ink/30">·</span>
              <span>
                <span className="font-semibold text-pine">{clinic.reviews}</span> reviews
              </span>
              <span className="text-ink/30">·</span>
              <span>
                reports in <span className="font-semibold text-pine">~{clinic.turnaround}</span>
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-bone shadow-card transition-transform hover:-translate-y-0.5"
              >
                Book an appointment
              </a>
              <a
                href="#visit"
                className="rounded-full border border-pine/20 px-6 py-3 text-sm font-semibold text-pine transition-colors hover:bg-sage"
              >
                Get directions
              </a>
            </div>
          </div>

          {/* storefront photo, tasteful inset */}
          <div className="relative">
            <div className="relative mx-auto max-w-md rounded-sm border border-pine/15 bg-bone p-2 shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-sage">
                <Image
                  src="/images/storefront.jpg"
                  alt="Medicare Diagnostic Centre shopfront with its blue signboard, Khetwadi, Girgaon, Mumbai"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover"
                />
              </div>
              <span className="mt-2.5 block px-1 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55">
                9th Khetwadi Lane · near Jain Mandir
              </span>
            </div>
            <span className="absolute -right-3 -top-3 hidden h-7 w-7 rounded-full border-2 border-brass/70 md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
