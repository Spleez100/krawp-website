import { Reveal } from "./Reveal";

const metrics = [
  { value: "—", label: "Farmers Reached" },
  { value: "—", label: "Crop Scans" },
  { value: "—", label: "Communities Served" },
  { value: "—", label: "Farming Decisions Supported" },
];

export function Impact() {
  return (
    <section id="impact" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-xl text-[1.9rem] text-forest sm:text-4xl">
            Measuring what <span className="editorial">actually changes</span> on the farm.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-muted-foreground">
            These figures will be published once verified. Nothing here is estimated.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 90} as="article">
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-surface p-6 sm:p-7">
                <span className="display text-5xl text-forest sm:text-6xl">{m.value}</span>
                <span className="mt-10 text-sm text-muted-foreground">{m.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
