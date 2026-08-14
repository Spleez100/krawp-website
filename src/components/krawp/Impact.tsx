import { Reveal } from "./Reveal";

const proofPoints = [
  {
    title: "Crop Scanning",
    body: "Analyze crop images and identify possible crop health problems.",
  },
  {
    title: "Cross-Platform",
    body: "Built for iOS and Android with the same Krawp account.",
  },
  {
    title: "Farm Records",
    body: "Keep previous crop scans and observations in one place.",
  },
  {
    title: "Practical Guidance",
    body: "Get explanations of possible causes and recommended next steps.",
  },
];

export function Impact() {
  return (
    <section id="impact" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-xl text-[1.9rem] text-forest sm:text-4xl">
            What Krawp <span className="editorial">actually does</span> for a farm.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-muted-foreground">
            Krawp is a decision-support tool. Each point below describes something the product
            does today.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {proofPoints.map((m, i) => (
            <Reveal key={m.title} delay={i * 90} as="article">
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-surface p-6 sm:p-7">
                <span className="text-lg text-forest sm:text-xl">{m.title}</span>
                <span className="mt-10 text-sm leading-relaxed text-muted-foreground">
                  {m.body}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
