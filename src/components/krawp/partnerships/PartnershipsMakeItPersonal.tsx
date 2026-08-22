import { Reveal } from "../Reveal";

const items = [
  "Maybe you have access to thousands of farmers.",
  "Maybe you work closely with governments.",
  "Maybe you have agricultural research that needs to reach the field.",
  "Maybe you operate across communities we haven't reached yet.",
  "Maybe you fund programmes that could benefit from better technology.",
  "Or maybe you simply have an idea that we haven't thought of yet.",
];

export function PartnershipsMakeItPersonal() {
  return (
    <section className="bg-mist px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            We're Open to Ideas
          </span>
          <h2 className="display mt-6 text-[2rem] text-forest sm:text-4xl">
            You already have something
            <br />
            <span className="editorial">Krawp needs</span>.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {items.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <p className="font-medium text-forest">
              We don't expect every partnership to fit into a predefined box.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tell us what you're working on, what you're trying to achieve, and where you think
            Krawp could fit.
          </p>
          <a
            href="#apply"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-lime px-8 py-3.5 text-[0.8rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5"
          >
            Tell Us About Your Idea →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
