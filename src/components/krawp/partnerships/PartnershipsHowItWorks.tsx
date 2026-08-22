import { Reveal } from "../Reveal";

const steps = [
  {
    num: "01",
    title: "Explore",
    body: "Tell us what you're working on and where you see an opportunity to collaborate.",
  },
  {
    num: "02",
    title: "Pilot",
    body: "Start with a defined community, programme, farmer group, or use case.",
  },
  {
    num: "03",
    title: "Learn",
    body: "Measure adoption, engagement, outcomes, and what needs to improve.",
  },
  {
    num: "04",
    title: "Scale",
    body: "Take what works to more farmers, communities, and regions.",
  },
];

export function PartnershipsHowItWorks() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Start small. Learn fast.
            <br />
            <span className="editorial">Scale what works</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 80} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-surface p-7 sm:p-8">
                <span className="text-[0.65rem] tracking-[0.16em] text-lime uppercase">{s.num}</span>
                <h3 className="mt-3 text-lg text-forest">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320}>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Not every partnership needs to start with a massive rollout.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
