"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-8 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <EnsoLogo />
          <span className="text-lg tracking-wide text-foreground font-serif">
            enso
          </span>
        </Link>

        <Link
          href="#contact"
          className="text-sm text-foreground hover:text-accent transition-colors tracking-wide"
        >
          Request Access
        </Link>
      </div>
    </header>
  );
}

function EnsoLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform group-hover:rotate-12"
    >
      <path
        d="M85 50c0 19.33-15.67 35-35 35S15 69.33 15 50s15.67-35 35-35c8 0 15.4 2.7 21.3 7.2"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        className="text-foreground"
      />
      <ellipse
        cx="71.3"
        cy="22.2"
        rx="4.5"
        ry="3.5"
        fill="currentColor"
        className="text-foreground"
        transform="rotate(-45 71.3 22.2)"
      />
    </svg>
  );
}
