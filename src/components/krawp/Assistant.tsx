import { Reveal } from "./Reveal";

const points = [
  {
    title: "Have the conversation",
    body: "Ask the Farm Assistant about a crop, a symptom or a decision in the plain language you'd use with a knowledgeable neighbour.",
  },
  {
    title: "Keep it going",
    body: "Follow up as the rain, the season and your crop change. The assistant remembers your farm, your scans and your earlier questions.",
  },
  {
    title: "Timely next steps",
    body: "Get clear, practical next steps while they're still useful — not a journey away, and not days too late.",
  },
  {
    title: "A more profitable farm",
    body: "Every answer is aimed at protecting yield, cutting avoidable losses and supporting decisions that help your business grow.",
  },
];

export function Assistant() {
  return (
    <section id="assistant" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            The Farm Assistant
          </span>
          <h2 className="display mt-6 max-w-3xl text-[2rem] text-forest sm:text-5xl">
            Ask anything. Keep the conversation going.{" "}
            <span className="editorial">Act with confidence</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            The Farm Assistant is a conversation, not a one-off answer. Talk to it about your farm,
            follow up as conditions change, and get timely, practical information on the next step
            towards a more profitable business.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
          <Reveal delay={100} className="order-2 lg:order-1">
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {points.map((p) => (
                <li
                  key={p.title}
                  className="flex h-full flex-col rounded-[1.75rem] bg-surface p-6 sm:p-7"
                >
                  <span className="flex items-center gap-2 text-lg text-forest">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {p.title}
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={180} className="order-1 lg:order-2">
            <div className="rounded-[2.25rem] bg-card p-4 shadow-lift sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-[0.8rem] text-primary-foreground">
                  K
                </span>
                <span className="text-sm text-forest">Farm Assistant</span>
                <span className="ml-auto shrink-0 rounded-full bg-lime px-2.5 py-1 text-[0.65rem] tracking-[0.1em] text-lime-foreground uppercase">
                  Conversation
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <div className="self-end max-w-[86%]">
                  <span className="text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
                    You
                  </span>
                  <p className="mt-1 rounded-3xl rounded-br-md bg-forest px-4 py-3 text-sm leading-relaxed text-primary-foreground">
                    The rain came late and my tomato leaves are curling. What should I focus on
                    first?
                  </p>
                </div>

                <div className="self-start max-w-[86%]">
                  <span className="text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Krawp
                  </span>
                  <p className="mt-1 rounded-3xl rounded-bl-md bg-mist px-4 py-3 text-sm leading-relaxed text-forest">
                    Curling leaves after a dry start often point to moisture stress — but check the
                    leaf undersides for small pests before deciding. Tell me what you find and I'll
                    help you plan the next step.
                  </p>
                </div>

                <div className="flex items-center gap-1 self-start rounded-3xl rounded-bl-md bg-mist px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest/50" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest/50 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest/50 [animation-delay:300ms]" />
                </div>

                <div className="self-end max-w-[86%]">
                  <span className="text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
                    You
                  </span>
                  <p className="mt-1 rounded-3xl rounded-br-md bg-forest px-4 py-3 text-sm leading-relaxed text-primary-foreground">
                    I found small insects under the leaves. It rained again overnight — should I
                    still spray?
                  </p>
                </div>

                <div className="self-start max-w-[86%]">
                  <span className="text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Krawp
                  </span>
                  <p className="mt-1 rounded-3xl rounded-bl-md bg-mist px-4 py-3 text-sm leading-relaxed text-forest">
                    Hold the spray until the canopy dries — a wet leaf dilutes your product and
                    wastes the investment. Assess the affected patch first; protecting this stand
                    now is what makes the difference at harvest.
                  </p>
                </div>
              </div>

              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                A typical conversation — and the follow-up that keeps the next step timely and
                clear.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
