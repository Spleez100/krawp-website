import { ArrowUpRight } from "lucide-react";
import { images } from "@/assets/images";
import { KrawpLogo } from "./KrawpLogo";
import { Reveal } from "./Reveal";

const columns = [
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Solutions", href: "#solutions" },
      { label: "Features", href: "#features" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Product",
    items: [
      { label: "Crop Health", href: "#solutions" },
      { label: "Weather", href: "#solutions" },
      { label: "Farm Diary", href: "#solutions" },
      { label: "Crop Encyclopedia", href: "#solutions" },
      { label: "Farm Assistant", href: "#solutions" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Krawp", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy Policy", href: "#contact" },
      { label: "Terms of Service", href: "#contact" },
    ],
  },
];

export function ClosingSection() {
  return (
    <section id="contact" className="relative px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem]">
        <img
          src={images.ctaField}
          alt="Wide green farmland at dusk"
          loading="lazy"
          width={1920}
          height={1100}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-forest/70 via-forest/55 to-forest/80" />

        <div className="relative px-5 pt-24 pb-5 sm:px-10 sm:pt-36">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="display text-[2.1rem] text-primary-foreground sm:text-5xl lg:text-[3.6rem]">
              Make farming decisions with{" "}
              <span className="editorial">more confidence</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              Krawp brings useful crop and farming information closer to the people who need
              it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              <a
                href="mailto:hello@krawp.com"
                className="inline-flex items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@krawp.com"
                className="inline-flex items-center rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm text-primary-foreground transition-colors duration-500 hover:bg-primary-foreground/10"
              >
                Contact Us
              </a>
            </div>
          </Reveal>

          <footer className="mx-auto mt-24 max-w-7xl rounded-[1.75rem] bg-card/95 p-6 shadow-lift backdrop-blur-md sm:mt-32 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
              <div>
                <span className="inline-flex text-forest">
                  <KrawpLogo />
                </span>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Practical farming information for better crop decisions.
                </p>
                <a
                  href="mailto:hello@krawp.com"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-forest transition-colors hover:bg-mist"
                >
                  hello@krawp.com
                </a>
              </div>

              <div className="grid gap-8 sm:grid-cols-3">
                {columns.map((c) => (
                  <div key={c.title}>
                    <h3 className="text-[0.8rem] text-forest">{c.title}</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {c.items.map((it) => (
                        <li key={it.label}>
                          <a
                            href={it.href}
                            className="text-sm text-muted-foreground transition-colors hover:text-forest"
                          >
                            {it.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-5">
              <p className="min-w-0 truncate text-xs text-muted-foreground">
                © 2026 Krawp. All rights reserved.
              </p>
              <span className="shrink-0 text-[0.7rem] tracking-[0.14em] text-forest/50 uppercase">
                Nigeria
              </span>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
