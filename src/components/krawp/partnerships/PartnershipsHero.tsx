import { images } from "@/assets/images";
import { Nav } from "../Nav";

const sectorTags = [
  "NGOs",
  "Government",
  "Research",
  "Agribusiness",
  "Finance",
  "Universities",
  "Foundations",
  "Farmer Organisations",
  "Technology",
];

export function PartnershipsHero() {
  return (
    <section className="relative px-3 pb-6 pt-3 sm:px-5 sm:pb-10 sm:pt-5">
      <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem]">
        <img
          src={images.partnershipHero}
          alt="African farmers collaborating on a farm, one showing the other something on a smartphone"
          width={1920}
          height={1200}
          className="h-[32rem] w-full object-cover sm:h-[44rem] lg:h-[46rem]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/70" />

        <Nav variant="partnerships" />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-7 sm:px-10 sm:pb-10">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.16em] text-primary-foreground/80 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Partner with Krawp
              </span>
              <h1 className="display mt-5 text-[2rem] text-primary-foreground sm:text-6xl lg:text-[4.4rem]">
                Let's build the future of agriculture,
                <br />
                <span className="editorial">together</span>.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Krawp is building technology that helps farmers understand their farms, make better
                decisions, and access practical agricultural intelligence.
              </p>
              <p className="mt-3 hidden max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:block sm:text-base">
                We work with organisations across agriculture, technology, research, government,
                finance, and development to take those tools further — into more communities, more
                farms, and more hands.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center rounded-full bg-lime px-5 py-2.5 text-[0.75rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-[0.8rem]"
                >
                  Become a Partner →
                </a>
                <a
                  href="mailto:partnerships@krawp.com"
                  className="inline-flex items-center justify-center rounded-full border border-primary-foreground/30 px-5 py-2.5 text-[0.75rem] font-medium tracking-wide text-primary-foreground transition-colors duration-500 hover:bg-primary-foreground/10 sm:px-6 sm:py-3 sm:text-[0.8rem]"
                >
                  Talk to Our Team
                </a>
              </div>
            </div>

            <div className="mt-9 hidden h-px w-full bg-primary-foreground/25 sm:block" />

            <div className="mt-4 hidden flex-wrap gap-x-6 gap-y-2 sm:flex">
              {sectorTags.map((tag) => (
                <span key={tag} className="text-xs text-primary-foreground/60">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
