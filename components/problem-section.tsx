export function ProblemSection() {
  return (
    <section id="problem" className="py-32 md:py-40 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-24">
          <p className="text-sm tracking-widest uppercase text-accent mb-6">
            The Reality
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal tracking-tight text-foreground leading-[1.15] text-balance mb-8">
            Every call is a performance without a script
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Names, past conversations, promises made, org politics. You need it
            all at your fingertips while building rapport. Right now, you're
            doing that prep scattered across tabs — or not at all.
          </p>
        </div>

        <div className="space-y-16">
          <ProblemItem
            number="01"
            title="The Pre-Call Scramble"
            description="10 minutes before a call, you're hunting through old notes, Slack threads, and email. Who am I talking to? What did we promise last time?"
          />
          <ProblemItem
            number="02"
            title="The Context Switching Tax"
            description="Back-to-back calls with completely different customers. Each switch costs mental energy. The chance you'll mix things up grows with every call."
          />
          <ProblemItem
            number="03"
            title="The Dropped Ball"
            description="Three weeks ago you said you'd 'circle back on that.' You forgot. They didn't. Now you look disorganized — or worse, uncaring."
          />
        </div>

        <div className="mt-32 pt-16 border-t border-border">
          <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed italic max-w-2xl">
            "I have 6 calls today. By the fourth one, I can barely remember what
            happened in the first."
          </p>
          <p className="text-sm text-muted-foreground mt-6 tracking-wide">
            — Every CSM, ever
          </p>
        </div>
      </div>
    </section>
  );
}

function ProblemItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid md:grid-cols-12 gap-6 md:gap-12 items-start">
      <div className="md:col-span-1">
        <span className="text-sm text-accent tracking-wider">{number}</span>
      </div>
      <div className="md:col-span-4">
        <h3 className="font-serif text-2xl text-foreground">{title}</h3>
      </div>
      <div className="md:col-span-7">
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
