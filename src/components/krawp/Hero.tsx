import { ArrowDown, ArrowUpRight } from "lucide-react";
import { images } from "@/assets/images";
import { Nav } from "./Nav";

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
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/25 to-black/65" />

        <Nav />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-7 sm:px-10 sm:pb-10">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <h1 className="display text-[2.6rem] text-primary-foreground sm:text-6xl lg:text-[4.4rem]">
                Smarter Farming for
                <br />
                <span className="editorial">Better Crop Decisions</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Krawp helps farmers understand crop health, identify potential problems and
                make better farming decisions from their phone.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href="#features"
                  className="inline-flex items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5"
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm text-primary-foreground transition-colors duration-500 hover:bg-primary-foreground/10"
                >
                  Meet Krawp
                </a>
              </div>
            </div>

            <div className="mt-9 h-px w-full bg-primary-foreground/25" />

            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <span className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.14em] text-primary-foreground/70 uppercase">
                Scroll <ArrowDown className="h-3.5 w-3.5" />
              </span>
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex -space-x-2">
                  {[images.farmer1, images.farmer2, images.solAssistant].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      loading="lazy"
                      width={64}
                      height={64}
                      className="h-8 w-8 rounded-full border border-primary-foreground/50 object-cover"
                    />
                  ))}
                </div>
                <span className="truncate text-xs text-primary-foreground/80">
                  Built for African farmers
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
