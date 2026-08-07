import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Scan your crop",
    body: "Take a photo of the affected crop.",
  },
  {
    n: "02",
    title: "Understand the problem",
    body: "Krawp provides information about the possible crop issue.",
  },
  {
    n: "03",
    title: "Take action",
    body: "Get practical information to help you decide what to do next.",
  },
];

export function HowItWorks() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-xl text-[1.9rem] text-forest sm:text-4xl">
            Three steps, <span className="editorial">nothing more</span>.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} as="li">
              <div className="border-t border-border pt-5">
                <span className="text-[0.7rem] tracking-[0.18em] text-lime-foreground/70">
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl text-forest sm:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
