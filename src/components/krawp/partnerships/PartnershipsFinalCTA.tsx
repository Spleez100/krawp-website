import { Reveal } from "../Reveal";

const sectorTags = [
  "NGOs",
  "Government",
  "Research",
  "Business",
  "Finance",
  "Technology",
  "Communities",
];

export function PartnershipsFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-forest px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="display text-[2rem] text-primary-foreground sm:text-5xl lg:text-[3.6rem]">
            The future of agriculture
            <br />
            will be <span className="editorial">built together</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            If you're working to make agriculture more productive, resilient, accessible, or
            connected, we'd love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#apply"
              className="inline-flex items-center justify-center rounded-full bg-lime px-8 py-3.5 text-[0.8rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5"
            >
              Partner With Krawp →
            </a>
            <a
              href="mailto:partnerships@krawp.com"
              className="inline-flex items-center justify-center rounded-full border border-primary-foreground/30 px-8 py-3.5 text-[0.8rem] font-medium tracking-wide text-primary-foreground transition-colors duration-500 hover:bg-primary-foreground/10"
            >
              Contact Our Team
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {sectorTags.map((tag) => (
              <span key={tag} className="text-xs text-primary-foreground/50">
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
