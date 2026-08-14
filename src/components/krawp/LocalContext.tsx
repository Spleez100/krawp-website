import { images } from "@/assets/images";
import { Reveal } from "./Reveal";

const points = [
  {
    title: "Local crops, local problems",
    body: "Maize, cassava, tomato, pepper, yam and rice behave differently. Krawp is being built around the crops Nigerian farmers actually grow.",
  },
  {
    title: "Information within reach",
    body: "Extension officers cannot be everywhere. Krawp puts practical guidance a few taps away instead of a day's journey.",
  },
  {
    title: "Language matters",
    body: "Farming advice only works when it is understood. We are designing for simple English first, with local languages planned.",
  },
  {
    title: "Weather that differs by region",
    body: "Rain in the south is not rain in the north. Conditions are presented in the context of where the farm is.",
  },
  {
    title: "Real farming practice",
    body: "Mixed cropping, shared land and manual work are normal here. The product should fit that, not the other way round.",
  },
  {
    title: "The phones people own",
    body: "Built to stay light on modest Android phones and patient with slow connections.",
  },
];

export function LocalContext() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-card shadow-soft">
        <img
          src={images.localContext}
          alt="Farming community working small plots of red soil in Nigeria"
          loading="lazy"
          width={1600}
          height={1200}
          className="h-64 w-full object-cover sm:h-[26rem]"
        />
        <div className="p-6 sm:p-12">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              African context
            </span>
            <h2 className="display mt-6 max-w-2xl text-[1.9rem] text-forest sm:text-5xl">
              Built for the realities of{" "}
              <span className="editorial">farming in Africa</span>.
            </h2>
          </Reveal>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Farmers often have limited access to timely crop information and expert
            agricultural support. Krawp puts practical crop information closer to the farmer,
            using a smartphone as the starting point.
          </p>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <h3 className="text-[0.95rem] text-forest">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
