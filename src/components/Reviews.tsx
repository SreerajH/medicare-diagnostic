import { reviews, clinic } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Stars from "./Stars";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="In their words"
          dev="रुग्णांचे अनुभव"
          title="What our patients say"
          intro={`Rated ${clinic.rating} from ${clinic.reviews} Google reviews.`}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              as="article"
              key={r.name}
              delay={i * 0.07}
              className="flex h-full flex-col rounded-xl border border-pine/10 bg-bone p-7 shadow-card"
            >
              <Stars count={5} size={16} className="text-brass" />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-pine/10 pt-4 text-sm font-semibold text-pine">
                {r.name}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
