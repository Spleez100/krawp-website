import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What is Krawp?",
    a: "Krawp is a farming app that helps farmers understand crop health, identify possible crop problems from images, and get practical information for making better decisions.",
  },
  {
    q: "How does crop scanning work?",
    a: "A farmer takes or uploads a photo of a crop. Krawp analyzes the image and provides information about possible crop health problems, their possible causes, and recommended next steps.",
  },
  {
    q: "Does Krawp use AI?",
    a: "Yes. AI is a core part of Krawp's crop analysis and Farm Assistant features. It helps turn crop images and farmer questions into useful information.",
  },
  {
    q: "Can I talk to the Farm Assistant?",
    a: "Yes. The Farm Assistant lets you ask farming questions in plain language, as if you were talking to a knowledgeable farmer who knows your crops.",
  },
  {
    q: "Can I have a follow-up conversation?",
    a: "Yes. You can keep chatting with the Farm Assistant as conditions change. It remembers your farm, your scans and your earlier questions, so follow-ups stay in context.",
  },
  {
    q: "Will Krawp help make my farm more profitable?",
    a: "Krawp supports more informed decisions that protect yield, reduce avoidable losses and cut waste — the kind of timely next steps that help a farming business grow over time. It supports your own judgement, it does not replace it.",
  },
  {
    q: "Can I use Krawp on Android and iPhone?",
    a: "Yes. Krawp is being built for both iOS and Android, with the same account and synchronized information across supported devices.",
  },
  {
    q: "Does Krawp replace an agricultural expert?",
    a: "No. Krawp provides information and decision support. Farmers should use their own judgement and seek qualified agricultural advice when necessary.",
  },
  {
    q: "Is Krawp available in Africa?",
    a: "Krawp is being built first for farmers in Nigeria. Availability in other countries will be announced as the app launches in each market.",
  },
  {
    q: "Can I see my previous scans?",
    a: "Yes. Past scans and diary entries stay in your account, so you can look back at what happened earlier in the season.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-5 py-20 sm:px-8 sm:py-28">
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
                          isOpen ? "bg-lime text-lime-foreground" : "bg-card text-muted-foreground"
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
