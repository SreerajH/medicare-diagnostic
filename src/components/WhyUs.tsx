import { whyUs } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why" className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Why families return"
          dev="विश्वास"
          title="Fast, careful, and the same faces year after year"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <Reveal
              as="article"
              key={w.title}
              delay={i * 0.06}
              className="flex h-full flex-col rounded-xl border border-pine/10 bg-bone p-6 shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="font-display text-3xl font-semibold tracking-tight text-brass">
                {w.stat}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-pine">
                {w.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                {w.note}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
