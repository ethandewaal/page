export function SolutionSection() {
  return (
    <section id="solution" className="py-32 md:py-40 px-8 bg-secondary">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-24">
          <p className="text-sm tracking-widest uppercase text-accent mb-6">
            How Enso Works
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal tracking-tight text-foreground leading-[1.15] text-balance">
            The backstage crew that makes you look like a star
          </h2>
        </div>

        <div className="space-y-24">
          <SolutionItem
            number="01"
            title="Prep Briefs"
            subtitle="Walk in like you spent 30 minutes preparing — in under 2."
            description="Enso synthesizes your CRM, past conversations, support tickets, and email into one clean brief. Who you're meeting, what they care about, what you promised, and what to watch for."
          />
          <SolutionItem
            number="02"
            title="Live Intelligence"
            subtitle="Never get caught flat-footed again."
            description="During every call, see who's on the line, their history with you, the account health, and key talking points. All without asking them to repeat themselves."
          />
          <SolutionItem
            number="03"
            title="Commitment Tracking"
            subtitle="Nothing falls through the cracks."
            description="Enso tracks every commitment — yours and theirs. It surfaces open items before each call so you never forget a promise again."
          />
          <SolutionItem
            number="04"
            title="Automatic Follow-Through"
            subtitle="The call ends. The work is already done."
            description="Enso writes your summary, drafts your follow-up, and preps your CRM update. You review, tweak, click send. What used to take 20 minutes takes 2."
          />
        </div>

        {/* Before/After comparison */}
        <div className="mt-32 pt-16 border-t border-border">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-sm tracking-widest uppercase text-muted-foreground mb-8">
                Without Enso
              </p>
              <ul className="space-y-4 text-muted-foreground">
                <li>15-20 min prep per call</li>
                <li>Scrambling for context</li>
                <li>Forgetting commitments</li>
                <li>Post-call admin backlog</li>
                <li>5-6 productive calls max</li>
              </ul>
            </div>
            <div>
              <p className="text-sm tracking-widest uppercase text-foreground mb-8">
                With Enso
              </p>
              <ul className="space-y-4 text-foreground">
                <li>2-minute prep brief</li>
                <li>Context loaded automatically</li>
                <li>Open items surfaced proactively</li>
                <li>Notes and follow-ups drafted</li>
                <li>Handle 8-10 calls with confidence</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionItem({
  number,
  title,
  subtitle,
  description,
}: {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <div className="grid md:grid-cols-12 gap-6 md:gap-12 items-start">
      <div className="md:col-span-1">
        <span className="text-sm text-accent tracking-wider">{number}</span>
      </div>
      <div className="md:col-span-4">
        <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-2">
          {title}
        </h3>
        <p className="text-accent text-sm">{subtitle}</p>
      </div>
      <div className="md:col-span-7">
        <p className="text-muted-foreground leading-relaxed text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
