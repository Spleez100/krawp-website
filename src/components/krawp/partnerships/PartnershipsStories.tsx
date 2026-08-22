import { Reveal } from "../Reveal";

const placeholders = [1, 2, 3];

export function PartnershipsStories() {
  return (
    <section id="stories" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Built together.
            <br />
            <span className="editorial">Measured in the real world</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {placeholders.map((_, i) => (
            <Reveal key={i} delay={i * 80} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-dashed border-border bg-surface p-7 sm:p-8">
                <span className="text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
                  Case Study
                </span>
                <div className="mt-6 space-y-3">
                  <div className="h-4 w-3/4 rounded-full bg-border" />
                  <div className="h-3 w-1/2 rounded-full bg-border" />
                </div>
                <div className="mt-6 space-y-2">
                  <div className="h-3 w-full rounded-full bg-border/60" />
                  <div className="h-3 w-5/6 rounded-full bg-border/60" />
                  <div className="h-3 w-2/3 rounded-full bg-border/60" />
                </div>
                <div className="mt-auto pt-6">
                  <span className="text-[0.75rem] text-muted-foreground">
                    Your organisation could be our next story.
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240}>
          <div className="mt-10 text-center">
            <a
              href="#apply"
              className="inline-flex items-center justify-center rounded-full bg-lime px-8 py-3.5 text-[0.8rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5"
            >
              Start a Partnership →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
