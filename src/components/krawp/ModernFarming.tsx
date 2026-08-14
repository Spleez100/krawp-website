import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

export function ModernFarming() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Product example
          </span>
          <h2 className="display mt-6 max-w-2xl text-[2rem] text-forest sm:text-5xl">
            From a crop photo to{" "}
            <span className="editorial">information you can use</span>.
          </h2>
        </Reveal>

        <Reveal delay={100} className="relative mt-10">
          <div className="overflow-hidden rounded-[2.25rem]">
            <img
              src={images.solCropHealth}
              alt="Close-up of a crop leaf showing disease symptoms"
              loading="lazy"
              width={1600}
              height={1200}
              className="h-[26rem] w-full object-cover sm:h-[34rem]"
            />
          </div>

          <div className="mx-4 -mt-16 rounded-[1.75rem] bg-card p-5 shadow-lift sm:absolute sm:right-8 sm:bottom-8 sm:mx-0 sm:mt-0 sm:max-w-sm sm:p-6">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <span className="text-[0.7rem] tracking-[0.14em] text-forest/60 uppercase">
                Crop Health
              </span>
              <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-[0.65rem] tracking-[0.1em] text-forest/70 uppercase">
                Example
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Possible issue detected</p>
            <p className="mt-1 text-xl text-forest">Early Blight</p>

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Possible causes</p>
              <p className="mt-1 text-sm leading-relaxed text-forest">
                High moisture and prolonged leaf wetness.
              </p>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Recommended action</p>
              <p className="mt-1 text-sm leading-relaxed text-forest">
                Improve airflow and remove affected plant material where appropriate.
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-10">
          An illustration of the kind of information Krawp provides. Krawp supports the
          farmer's own judgement rather than replacing it.
        </p>
      </div>
    </section>
  );
}
