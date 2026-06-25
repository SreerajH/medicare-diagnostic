import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";
import Waveform from "./Waveform";

export default function TrustedName() {
  return (
    <section className="relative overflow-hidden bg-pine py-20 text-bone md:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-8 h-16 opacity-30">
        <Waveform variant="hero" className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brass-soft">
            A trusted name in Girgaon
          </span>
          <span lang="mr" className="ml-3 align-middle font-deva text-base text-brass-soft/80">
            गिरगावमधील विश्वासाचे नाव
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-snug tracking-tight sm:text-[2.6rem]">
            An established local centre, built on careful work and time.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">
            For more than a decade, families across Khetwadi and Girgaon have come
            to Medicare for their scans and cardiac studies. The setup is small and
            spotless, the team is patient, and reports are ready the same visit. We
            work by appointment so your slot is yours, with no long wait.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brass px-6 py-3 text-sm font-semibold text-pine-deep shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Book an appointment
            </a>
            <a
              href={`tel:${clinic.phoneRaw}`}
              className="rounded-full border border-bone/25 px-6 py-3 text-sm font-semibold text-bone transition-colors hover:bg-bone/10"
            >
              Call {clinic.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
