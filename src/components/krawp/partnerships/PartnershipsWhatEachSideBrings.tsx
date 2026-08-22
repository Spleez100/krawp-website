import { Reveal } from "../Reveal";

const youBring = [
  "Farmer networks",
  "Local knowledge",
  "Agricultural expertise",
  "Research",
  "Distribution",
  "Funding",
  "Infrastructure",
  "Community relationships",
  "Industry expertise",
];

const krawpBrings = [
  "Agricultural technology",
  "AI-powered capabilities",
  "Farmer-facing software",
  "Product development",
  "Agricultural intelligence",
  "Technical implementation",
  "Product experimentation",
  "Measurement and learning",
  "Scalable technology",
];

export function PartnershipsWhatEachSideBrings() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="rounded-[2rem] bg-surface p-8 sm:p-10">
              <h2 className="text-xl text-forest sm:text-2xl">You bring</h2>
              <ul className="mt-6 space-y-3">
                {youBring.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[2rem] bg-forest p-8 text-primary-foreground sm:p-10">
              <h2 className="text-xl sm:text-2xl">Krawp brings</h2>
              <ul className="mt-6 space-y-3">
                {krawpBrings.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-primary-foreground/85"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <h3 className="display mt-16 text-center text-[2rem] text-forest sm:text-4xl">
            Together, we can <span className="editorial">move faster</span>.
          </h3>
        </Reveal>
      </div>
    </section>
  );
}
