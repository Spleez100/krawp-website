import { Reveal } from "../Reveal";

const models = [
  {
    title: "Strategic Partnerships",
    body: "Work together on initiatives that advance agricultural technology and farmer outcomes.",
  },
  {
    title: "Distribution Partnerships",
    body: "Use existing networks and programmes to bring Krawp to more farmers.",
  },
  {
    title: "Research Partnerships",
    body: "Collaborate on research, agricultural intelligence, datasets, and product validation.",
  },
  {
    title: "Programme Partnerships",
    body: "Integrate Krawp into existing agricultural, development, or community programmes.",
  },
  {
    title: "Technology Partnerships",
    body: "Connect Krawp with platforms, infrastructure, APIs, hardware, or other technology.",
  },
  {
    title: "Funding & Impact Partnerships",
    body: "Support deployments that bring agricultural technology to underserved communities.",
  },
];

export function PartnershipsModels() {
  return (
    <section id="product" className="bg-card px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Different organisations.
            <br />
            <span className="editorial">Different opportunities</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.title} delay={i * 70} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-surface p-7 sm:p-8">
                <h3 className="text-base font-medium text-forest">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
