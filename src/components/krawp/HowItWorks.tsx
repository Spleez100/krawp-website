import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Take a photo",
    body: "Photograph the affected crop with the phone already in your pocket.",
  },
  {
    n: "02",
    title: "Krawp analyzes the crop",
    body: "AI reviews the image and looks for signs of common crop health problems.",
  },
  {
    n: "03",
    title: "A possible problem is identified",
    body: "You see what may be affecting the crop, in plain language.",
  },
  {
    n: "04",
    title: "You get an explanation",
    body: "Krawp describes the possible causes behind what it found.",
  },
  {
    n: "05",
    title: "Practical next steps",
    body: "Krawp suggests actions to consider, so the decision stays yours.",
  },
];

export function HowItWorks() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            How Krawp works
          </span>
          <h2 className="display mt-6 max-w-2xl text-[1.9rem] text-forest sm:text-4xl">
            Behind Krawp is AI that helps turn a simple crop photo into{" "}
            <span className="editorial">useful farming information</span>.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} as="li">
              <div className="border-t border-border pt-5">
                <span className="text-[0.7rem] tracking-[0.18em] text-forest/50">{s.n}</span>
                <h3 className="mt-4 text-lg text-forest sm:text-xl">{s.title}</h3>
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
