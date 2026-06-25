"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";

const links = [
  { href: "#specialities", label: "Specialities" },
  { href: "#why", label: "Why families return" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-pine/10 bg-bone/90 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-pine">
            {clinic.shortName}
          </span>
          <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-brass" />
          <span lang="mr" className="font-deva text-sm text-ink/60">
            {clinic.shortNameDev}
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-pine"
            >
              {l.label}
            </a>
          ))}
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-bone shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Book on WhatsApp
          </a>
        </div>

        <a
          href={clinic.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-bone md:hidden"
        >
          Book
        </a>
      </nav>
    </header>
  );
}
