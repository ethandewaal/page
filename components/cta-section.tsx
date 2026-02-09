"use client";

import React from "react"

import { useState } from "react";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-32 md:py-40 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <p className="text-sm tracking-widest uppercase text-accent mb-6">
              Design Partners
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-normal tracking-tight text-foreground leading-[1.15] text-balance mb-8">
              Help us build what you wish existed
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're looking for 10 design partners drowning in calls who want to
              shape something built for how you actually work. Free access,
              direct input into the roadmap, and a team that listens.
            </p>
          </div>

          <div>
            {submitted ? (
              <div className="py-12">
                <p className="font-serif text-3xl text-foreground mb-4">
                  Thank you.
                </p>
                <p className="text-muted-foreground">
                  We'll be in touch soon to discuss the design partner program.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm tracking-wide text-muted-foreground block mb-3"
                  >
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 text-foreground hover:text-accent transition-colors group pt-4"
                >
                  <span className="text-sm tracking-widest uppercase">
                    Request Access
                  </span>
                  <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
