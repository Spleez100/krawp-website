import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Krawp
          </span>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <h2 className="display max-w-2xl text-[2.1rem] text-forest sm:text-5xl lg:text-[3.4rem]">
              Better information helps farmers make{" "}
              <span className="editorial">better decisions</span>.
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-xl lg:pt-4">
            <p className="text-base leading-relaxed text-muted-foreground">
              Most farming decisions are made with very little information. A leaf changes
              colour, the rain arrives late, a crop grows slower than last season — and there
              is often no one nearby to ask.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Krawp brings practical crop and farming information into the phone farmers
              already carry, in plain language, so the next step is clearer.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-12 sm:mt-16">
          <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr] sm:gap-4">
            <div className="group overflow-hidden rounded-[2rem]">
              <img
                src={images.modern1}
                alt="Two farmers inspecting rows of young crops"
                loading="lazy"
                width={1000}
                height={1200}
                className="h-72 w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] sm:h-[26rem]"
              />
            </div>
            <div className="grid gap-3 sm:gap-4">
              <div className="group overflow-hidden rounded-[2rem]">
                <img
                  src={images.introLeaf}
                  alt="Farmer examining a leaf closely"
                  loading="lazy"
                  width={1200}
                  height={1400}
                  className="h-56 w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] sm:h-[16rem]"
                />
              </div>
              <div className="flex flex-col justify-end rounded-[2rem] bg-mist p-6">
                <p className="text-sm leading-relaxed text-forest">
                  Farming → Crops → Information → Better decisions.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  The shortest path we can build.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
