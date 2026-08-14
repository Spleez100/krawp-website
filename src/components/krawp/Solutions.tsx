import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const solutions = [
  {
    title: "Crop Health",
    body: "Krawp uses AI to examine crop images and help identify possible diseases or crop health problems.",
    image: images.solCropHealth,
    alt: "Close-up of a maize leaf with disease spots",
  },
  {
    title: "Crop Monitoring",
    body: "Monitor crop conditions and keep a record of previous observations.",
    image: images.modern1,
    alt: "Farmers inspecting rows of young crops",
  },
  {
    title: "Farming Guidance",
    body: "Get practical recommendations based on the crop problem, available information and your farming context.",
    image: images.solAssistant,
    alt: "Young farmer using a smartphone in a maize field",
  },
  {
    title: "Farm Diary",
    body: "Keep important farm observations and activities organized in one place.",
    image: images.solDiary,
    alt: "Farmer writing notes beside a vegetable farm",
  },
  {
    title: "Crop Encyclopedia",
    body: "Access useful information about crops, diseases, symptoms, causes, prevention and treatment.",
    image: images.solEncyclopedia,
    alt: "Rows of tomato and pepper crops on red soil",
  },
  {
    title: "Weather & Farm Conditions",
    body: "Understand weather and environmental conditions that may affect farming decisions.",
    image: images.solWeather,
    alt: "Rain clouds gathering over farmland",
  },
];

export function Solutions() {
  const [open, setOpen] = useState(0);
  const active = solutions[open] ?? solutions[0]!;

  return (
    <section id="solutions" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl rounded-[2.25rem] bg-card p-6 shadow-soft sm:p-12">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Solutions
          </span>
          <h2 className="display mt-6 max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Smart Farming Solutions
            <br />
            <span className="editorial">Made For The Field</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <ul className="flex flex-col gap-2.5">
            {solutions.map((s, i) => {
              const isOpen = i === open;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-expanded={isOpen}
                    className={`w-full rounded-[1.5rem] px-5 py-4 text-left transition-colors duration-500 ${
                      isOpen ? "bg-mist" : "bg-surface hover:bg-mist/70"
                    }`}
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                      <span className="truncate text-base text-forest sm:text-lg">
                        {s.title}
                      </span>
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                          isOpen
                            ? "bg-lime text-lime-foreground"
                            : "bg-card text-muted-foreground"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                    <div
                      className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-700 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <p className="min-h-0 pr-8 text-sm leading-relaxed text-muted-foreground">
                        <span className="block pt-3">{s.body}</span>
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="overflow-hidden rounded-[2rem] bg-mist">
            <img
              key={active.image}
              src={active.image}
              alt={active.alt}
              loading="lazy"
              width={1200}
              height={1400}
              className="h-80 w-full object-cover transition-opacity duration-700 sm:h-full sm:min-h-[30rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
