"use client";

import Link from "next/link";

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-8 pt-32 pb-24">
      <div className="max-w-4xl mx-auto text-center">
        {/* Large Enso Symbol */}
        <div className="mb-16">
          <svg
            width="180"
            height="180"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto"
          >
            <path
              d="M85 50c0 19.33-15.67 35-35 35S15 69.33 15 50s15.67-35 35-35c8 0 15.4 2.7 21.3 7.2"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              className="text-foreground"
            />
            <ellipse
              cx="71.3"
              cy="22.2"
              rx="3.5"
              ry="2.5"
              fill="currentColor"
              className="text-foreground"
              transform="rotate(-45 71.3 22.2)"
            />
          </svg>
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-foreground leading-[1.1] text-balance mb-8">
          8 calls a day.
          <br />
          Zero scrambling.
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-16 leading-relaxed text-pretty">
          The daily operating hub for customer-facing professionals. Prep
          briefs, live context, automatic follow-ups.
        </p>

        <Link
          href="#contact"
          className="inline-flex items-center gap-3 text-foreground hover:text-accent transition-colors group"
        >
          <span className="text-sm tracking-widest uppercase">
            Request Early Access
          </span>
          <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
        </Link>
      </div>
    </section>
  );
}
