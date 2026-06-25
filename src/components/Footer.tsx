import { clinic } from "@/lib/clinic";
import Waveform from "./Waveform";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-pine-deep text-bone">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold tracking-tight">
                {clinic.shortName}
              </span>
              <span aria-hidden className="h-2 w-2 rounded-full bg-brass" />
            </div>
            <p lang="mr" className="mt-1 font-deva text-sm text-bone/70">
              {clinic.nameDev}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-bone/65">
              Heart and imaging diagnostics in Girgaon, Mumbai. 2D Echo, Colour
              Doppler, Sonography, Digital X-Ray, Sonomammography and ECG.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Contact
            </p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-bone/75">
              <p>{clinic.address.line1}</p>
              <p>{clinic.address.line2}</p>
              <p>
                {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
              </p>
              <p className="pt-1">
                <a href={`tel:${clinic.phoneRaw}`} className="hover:text-bone">
                  {clinic.phone}
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Hours
            </p>
            <ul className="mt-3 space-y-1 text-sm text-bone/75">
              <li className="flex justify-between gap-6">
                <span>Mon – Sat</span>
                <span className="text-bone">7:30 am – 8:00 pm</span>
              </li>
              <li className="flex justify-between gap-6">
                <span>Sun</span>
                <span className="font-semibold uppercase tracking-wide text-brass-soft">
                  Closed
                </span>
              </li>
            </ul>
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-pine-deep transition-transform hover:-translate-y-0.5"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* final thin brass waveform */}
      <div className="h-10 w-full opacity-50">
        <Waveform variant="divider" className="h-full w-full" />
      </div>

      <div className="border-t border-bone/10 px-5 py-5">
        <p className="mx-auto max-w-6xl text-center text-xs text-bone/55">
          © {clinic.name}, Girgaon, Mumbai. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
