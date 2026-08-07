import { useState } from "react";
import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const tabs = [
  {
    label: "Overview",
    caption: "Everything in one place, built for a phone in the field.",
    image: images.solAssistant,
    alt: "Farmer holding a phone among maize plants",
  },
  {
    label: "Crop Health",
    caption: "Photograph the affected crop and read what may be happening.",
    image: images.solCropHealth,
    alt: "Diseased maize leaf held in a hand",
  },
  {
    label: "Weather",
    caption: "See the conditions that affect planting, spraying and harvest.",
    image: images.solWeather,
    alt: "Storm clouds over green farmland",
  },
  {
    label: "Farm Diary",
    caption: "Keep a simple record of what you did and what you noticed.",
    image: images.solDiary,
    alt: "Farmer writing in a notebook on the farm",
  },
  {
    label: "Crop Encyclopedia",
    caption: "Look up crops and common problems in plain language.",
    image: images.solEncyclopedia,
    alt: "Neat rows of vegetable crops",
  },
];

export function Experience() {
  const [i, setI] = useState(0);
  const active = tabs[i] ?? tabs[0]!;

  return (
    <section id="features" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            How it works
          </span>
          <h2 className="display mt-6 max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Smart Farming Made
            <br />
            <span className="editorial">Simple and Practical</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-9">
          <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((t, idx) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setI(idx)}
                aria-current={idx === i}
                className={`shrink-0 snap-start rounded-full px-4 py-2 text-[0.8rem] whitespace-nowrap transition-colors duration-500 ${
                  idx === i
                    ? "bg-forest text-primary-foreground"
                    : "bg-surface text-forest/70 hover:bg-mist"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-6">
          <figure className="overflow-hidden rounded-[2.25rem] bg-card p-3 shadow-lift sm:p-4">
            <img
              key={active.image}
              src={active.image}
              alt={active.alt}
              loading="lazy"
              width={1200}
              height={1400}
              className="h-[22rem] w-full rounded-[1.6rem] object-cover transition-opacity duration-700 sm:h-[34rem]"
            />
            <figcaption className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-3 py-4 sm:px-4">
              <span className="min-w-0 text-sm text-muted-foreground">{active.caption}</span>
              <span className="shrink-0 text-[0.7rem] tracking-[0.14em] text-forest/60 uppercase">
                {active.label}
              </span>
            </figcaption>
          </figure>
          <p className="mt-4 text-xs text-muted-foreground">
            Product visuals are placeholders — replace with Krawp app screenshots in{" "}
            <code className="text-forest">src/assets/images.ts</code>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
