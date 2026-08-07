import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const frames = [
  { image: images.modern1, caption: "Checking the field together", alt: "Farmers inspecting crop rows" },
  { image: images.modern2, caption: "Soil that carries the season", alt: "Hands holding red farm soil" },
  { image: images.modern3, caption: "Small plots, real decisions", alt: "Aerial view of small farm plots" },
];

export function ModernFarming() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-2xl text-[2rem] text-forest sm:text-5xl">
            Technology should make farming{" "}
            <span className="editorial">simpler</span>.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {frames.map((f, i) => (
            <Reveal key={f.caption} delay={i * 100} as="article">
              <div className="group overflow-hidden rounded-[1.75rem]">
                <img
                  src={f.image}
                  alt={f.alt}
                  loading="lazy"
                  width={1000}
                  height={1200}
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05] ${
                    i === 1 ? "h-72 sm:h-[26rem]" : "h-72 sm:h-[22rem]"
                  }`}
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{f.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
