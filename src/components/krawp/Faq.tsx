import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What is Krawp?",
    a: "Krawp is a mobile farming companion. It helps farmers look at crop problems, keep farm records, follow weather conditions and find practical farming information.",
  },
  {
    q: "How does crop scanning work?",
    a: "You take a photo of the affected part of the crop. Krawp reviews the photo and shows information about what may be affecting it, along with practical next steps to consider.",
  },
  {
    q: "Which crops can Krawp identify?",
    a: "Krawp is being built around commonly grown crops in Nigeria first, starting with staples such as maize, cassava, tomato and pepper. The list grows as the crop library expands.",
  },
  {
    q: "Can I use Krawp on Android and iPhone?",
    a: "Krawp is built for mobile use. Availability on each app store is announced as each version is released.",
  },
  {
    q: "What languages does Krawp support?",
    a: "English is supported today. Support for widely spoken Nigerian languages is planned.",
  },
  {
    q: "Can I see my previous scans?",
    a: "Yes. Past scans and diary entries stay in your account so you can look back at what happened earlier in the season.",
  },
  {
    q: "Does Krawp work without internet?",
    a: "Scanning needs a connection. Records you have already saved remain viewable, and Krawp is designed to stay usable on slow networks.",
  },
  {
    q: "Is Krawp free?",
    a: "Core farming features are free to use. Any future paid features will be clearly stated before you use them.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            FAQ
          </span>
          <h2 className="display mt-6 text-[2rem] text-forest sm:text-4xl">
            Common Farmer <span className="editorial">Questions</span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <ul className="flex flex-col gap-2.5">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={`w-full rounded-[1.5rem] px-5 py-4 text-left transition-colors duration-500 ${
                      isOpen ? "bg-mist" : "bg-surface hover:bg-mist/70"
                    }`}
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                      <span className="text-[0.95rem] text-forest">{f.q}</span>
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
                      <p className="min-h-0 pr-10 text-sm leading-relaxed text-muted-foreground">
                        <span className="block pt-3">{f.a}</span>
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
