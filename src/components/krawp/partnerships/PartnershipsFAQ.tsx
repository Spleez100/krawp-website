import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "../Reveal";

const faqs = [
  {
    q: "Who can partner with Krawp?",
    a: "NGOs, governments, development organisations, universities, research institutions, agribusinesses, financial institutions, foundations, farmer organisations, technology companies, and other organisations working to improve agriculture.",
  },
  {
    q: "Do we need a large programme to partner with Krawp?",
    a: "No. Partnerships can begin with a focused pilot, research project, community deployment, technology integration, or another clearly defined use case.",
  },
  {
    q: "Can Krawp work with government agencies?",
    a: "Yes. We are interested in exploring partnerships with public agencies and agricultural programmes where technology can create value for farmers.",
  },
  {
    q: "Can organisations fund deployments?",
    a: "Yes. We are open to conversations around grant-funded programmes, impact initiatives, and other models that expand access to agricultural technology.",
  },
  {
    q: "Can we integrate Krawp into our existing programme or platform?",
    a: "Where there is a strong product and farmer-use case, we can explore technical and programme integration.",
  },
  {
    q: "We have another partnership idea. Can we still contact you?",
    a: "Absolutely. Not every useful partnership fits into a predefined category.",
  },
];

export function PartnershipsFAQ() {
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
            Questions<span className="editorial">?</span>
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
