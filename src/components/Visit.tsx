import { clinic } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { MapPin, Phone, Clock, CreditCard, CalendarCheck } from "lucide-react";

export default function Visit() {
  return (
    <section id="visit" className="bg-sage py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Visit us"
          dev="आम्हाला भेट द्या"
          title="Find us in Khetwadi, Girgaon"
          intro="Appointment recommended. Call ahead to confirm your slot and we'll have you in and out without a wait."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* details */}
          <Reveal className="space-y-7">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
              <div>
                <p className="font-semibold text-pine">Address</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
                </p>
                <a
                  href={clinic.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-brass underline-offset-4 hover:underline"
                >
                  Get directions
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
              <div>
                <p className="font-semibold text-pine">Phone</p>
                <a
                  href={`tel:${clinic.phoneRaw}`}
                  className="mt-1 inline-block text-[15px] text-ink/75 hover:text-pine"
                >
                  {clinic.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
              <div className="w-full max-w-xs">
                <p className="font-semibold text-pine">Hours</p>
                <ul className="mt-2 space-y-1 text-[15px]">
                  {clinic.hours.map((h) => (
                    <li
                      key={h.day}
                      className={`flex items-center justify-between border-b border-pine/10 pb-1 ${
                        "closed" in h && h.closed ? "text-ink/50" : "text-ink/75"
                      }`}
                    >
                      <span>{h.day}</span>
                      <span
                        className={
                          "closed" in h && h.closed
                            ? "font-semibold uppercase tracking-wide text-brass"
                            : "font-medium text-pine"
                        }
                      >
                        {h.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
              <div>
                <p className="font-semibold text-pine">Appointments</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">
                  By appointment recommended. Call ahead to confirm your slot.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
              <div>
                <p className="font-semibold text-pine">Payments</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">
                  {clinic.payments.join(" · ")}
                </p>
              </div>
            </div>

            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-pine px-6 py-3 text-sm font-semibold text-bone shadow-card transition-transform hover:-translate-y-0.5"
            >
              Book on WhatsApp
            </a>
          </Reveal>

          {/* map */}
          <Reveal delay={0.1} className="overflow-hidden rounded-xl border border-pine/15 shadow-card">
            <iframe
              src={clinic.mapsEmbed}
              title={`Map to ${clinic.name}`}
              className="h-full min-h-[360px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
