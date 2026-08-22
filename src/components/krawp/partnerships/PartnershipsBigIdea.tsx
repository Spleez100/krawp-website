import { Reveal } from "../Reveal";

const pillars = [
  {
    title: "Reach",
    body: "Help useful technology reach farmers through existing networks, programmes, and communities.",
  },
  {
    title: "Technology",
    body: "Bring modern digital and AI capabilities into agricultural workflows.",
  },
  {
    title: "Scale",
    body: "Turn successful pilots into solutions that can reach thousands or millions of people.",
  },
];

export function PartnershipsBigIdea() {
  return (
    <section id="big-idea" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Why Partnerships Matter
          </span>
          <h2 className="display mx-auto mt-6 max-w-3xl text-[2rem] text-forest sm:text-5xl">
            Agriculture is too important
            <br />
            <span className="editorial">to solve alone</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Farmers need better tools. Organisations need better ways to reach them. Researchers
            need pathways from knowledge to the field. Governments need technology that can support
            programmes at scale.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Krawp brings these pieces together through technology built around the everyday
            realities of farmers.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-surface p-8 sm:p-10">
                <h3 className="text-xl text-forest sm:text-2xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
