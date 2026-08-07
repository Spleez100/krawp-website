import { Quote } from "lucide-react";
import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const stories = [
  {
    quote:
      "Placeholder story — replace with a real farmer account once collected. Describe what changed on the farm after using Krawp.",
    name: "Farmer name",
    place: "Location",
    crop: "Crop / farming type",
    image: images.farmer1,
    alt: "Portrait of a farmer standing in a green field",
  },
  {
    quote:
      "Placeholder story — replace with a real farmer account once collected. Keep the language simple and specific.",
    name: "Farmer name",
    place: "Location",
    crop: "Crop / farming type",
    image: images.farmer2,
    alt: "Portrait of a farmer holding fresh tomatoes",
  },
];

export function Stories() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Farmer stories
            </span>
            <h2 className="display mt-6 text-[2rem] text-forest sm:text-5xl">
              Real Stories Shared
              <br />
              <span className="editorial">by Farmers</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We only publish stories farmers have shared with us directly. The cards below
              are clearly marked placeholders until then.
            </p>
          </Reveal>

          <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {stories.map((s, i) => (
              <Reveal
                key={i}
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
                  <Quote className="mt-5 h-4 w-4 text-lime" />
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-forest">{s.quote}</p>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-sm text-forest">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.place} · {s.crop}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
