import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const needs = [
  {
    title: "Identifying crop problems early",
    body: "A photo of an affected leaf is often the fastest signal a farmer has. Krawp turns that photo into information about what may be happening.",
    image: images.farmer1,
    alt: "Farmer standing in a green field",
  },
  {
    title: "Finding practical information quickly",
    body: "Instead of waiting for advice, farmers get an explanation of possible causes and next steps they can weigh against what they know about their farm.",
    image: images.farmer2,
    alt: "Farmer holding freshly harvested tomatoes",
  },
];

export function Stories() {
  return (
    <section id="stories" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Built around farmers
            </span>
            <h2 className="display mt-6 text-[2rem] text-forest sm:text-5xl">
              Built Around
              <br />
              <span className="editorial">Farmers' Needs</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We are developing Krawp around the everyday challenges farmers face when
              identifying crop problems and finding practical information quickly.
            </p>
          </Reveal>

          <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {needs.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 120}
                as="article"
                className="w-[82vw] shrink-0 snap-start sm:w-auto"
              >
                <div className="flex h-full flex-col rounded-[1.75rem] bg-card p-4 shadow-soft">
                  <div className="overflow-hidden rounded-[1.4rem]">
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      width={1000}
                      height={1000}
                      className="h-48 w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.04] sm:h-56"
                    />
                  </div>
                  <h3 className="mt-5 text-lg text-forest">{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
