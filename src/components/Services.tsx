import { services } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { serviceIcons } from "./Icons";

export default function Services() {
  return (
    <section id="specialities" className="bg-sage py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Our specialities"
          dev="आमच्या सेवा"
          title="Heart and imaging, the work we do best"
          intro="A focused diagnostic centre built around cardiac and imaging studies, with the everyday tests families need close to home."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-pine/10 bg-pine/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <Reveal
                as="article"
                key={s.name}
                delay={i * 0.05}
                className="group flex h-full flex-col bg-bone p-7 transition-colors hover:bg-bone/60"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage text-pine ring-1 ring-pine/10 transition-colors group-hover:bg-pine group-hover:text-brass-soft">
                  <Icon />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-pine">
                  {s.name}
                </h3>
                <span lang="mr" className="mt-0.5 font-deva text-sm text-brass">
                  {s.dev}
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                  {s.line}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
