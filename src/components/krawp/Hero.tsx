import { images } from "@/assets/images";
import { Nav } from "./Nav";
import { StoreBadges } from "./StoreBadges";

export function Hero() {
  return (
    <section id="home" className="relative px-3 pb-6 pt-3 sm:px-5 sm:pb-10 sm:pt-5">
      <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem]">
        <img
          src={images.heroField}
          alt="Farmer walking through a maize field at golden hour"
          width={1920}
          height={1200}
          className="h-[38rem] w-full object-cover sm:h-[44rem] lg:h-[46rem]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/25 to-black/70" />

        <Nav />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-7 sm:px-10 sm:pb-10">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.16em] text-primary-foreground/80 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Smart farming
              </span>
              <h1 className="display mt-5 text-[2.6rem] text-primary-foreground sm:text-6xl lg:text-[4.4rem]">
                Know Your Crops.
                <br />
                <span className="editorial">Grow With Confidence</span>.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Krawp uses AI to help farmers identify crop problems, understand what may be causing
                them, and take practical action before small problems become bigger losses — or
                simply ask the Farm Assistant and keep the conversation going.
              </p>

              <StoreBadges id="get-app" className="mt-7" />
            </div>

            <div className="mt-9 h-px w-full bg-primary-foreground/25" />

            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <span className="min-w-0 truncate text-xs text-primary-foreground/80">
                Built for farmers in Nigeria, and across Africa over time.
              </span>
              <a
                href="#about"
                className="shrink-0 text-[0.7rem] tracking-[0.14em] text-primary-foreground/70 uppercase transition-colors hover:text-primary-foreground"
              >
                Learn more
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
