import { Reveal } from "../Reveal";

const impacts = [
  {
    title: "Better access to agricultural knowledge",
    body: "Make useful information easier for farmers to understand and act on.",
  },
  {
    title: "Better farm decisions",
    body: "Help farmers turn information into practical decisions.",
  },
  {
    title: "More accessible technology",
    body: "Bring useful digital tools to communities historically underserved by technology.",
  },
  {
    title: "A stronger agricultural ecosystem",
    body: "Connect farmers, organisations, businesses, researchers, and institutions through technology.",
  },
];

export function PartnershipsImpact() {
  return (
    <section id="impact" className="bg-mist px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            What We're Building Toward
          </span>
          <h2 className="display mx-auto mt-6 max-w-3xl text-[2rem] text-forest sm:text-5xl">
            Technology that creates
            <br />
            <span className="editorial">real value for farmers</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {impacts.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-card p-7 shadow-soft sm:p-8">
                <h3 className="text-base font-medium text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
