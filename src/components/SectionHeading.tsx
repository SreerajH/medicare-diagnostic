import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  dev?: string;
  title: string;
  intro?: string;
  light?: boolean;
};

export default function SectionHeading({ eyebrow, dev, title, intro, light }: Props) {
  return (
    <Reveal className="max-w-2xl">
      {eyebrow && (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${
            light ? "text-brass-soft" : "text-brass"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-bone" : "text-pine"
        }`}
      >
        {title}
        {dev && (
          <span
            lang="mr"
            className={`ml-3 align-middle font-deva text-lg font-normal ${
              light ? "text-brass-soft/90" : "text-brass"
            }`}
          >
            {dev}
          </span>
        )}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-bone/80" : "text-ink/75"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
