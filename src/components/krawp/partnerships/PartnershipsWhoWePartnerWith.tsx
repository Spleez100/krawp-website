import { Reveal } from "../Reveal";

const partners = [
  {
    title: "NGO & Development Organisations",
    body: "Bring Krawp into existing farmer, livelihood, food security, climate resilience, and community development programmes.",
    examples: [
      "Farmer programmes",
      "Food security",
      "Climate resilience",
      "Digital agriculture",
      "Youth programmes",
      "Women in agriculture",
      "Community deployments",
    ],
    cta: "Explore NGO Partnerships →",
  },
  {
    title: "Government & Public Agencies",
    body: "Work with Krawp to make agricultural technology more accessible through public programmes, extension systems, and farmer initiatives.",
    examples: [
      "Agricultural programmes",
      "Extension services",
      "Farmer support",
      "Digital public infrastructure",
      "State-level deployments",
      "National initiatives",
    ],
    cta: "Discuss a Government Partnership →",
  },
  {
    title: "Research & Universities",
    body: "Turn agricultural research and knowledge into tools that can reach farmers in the real world.",
    examples: [
      "Field research",
      "Agricultural datasets",
      "Model validation",
      "Pilot studies",
      "Crop research",
      "Student research",
      "Technology evaluation",
    ],
    cta: "Partner on Research →",
  },
  {
    title: "Agribusiness",
    body: "Connect products, services, expertise, and farmer programmes through technology built around farmers.",
    examples: [
      "Farmer engagement",
      "Input programmes",
      "Distribution",
      "Product education",
      "Market access",
      "Field operations",
    ],
    cta: "Explore Commercial Partnerships →",
  },
  {
    title: "Financial Institutions",
    body: "Help connect farmers with financial products, services, and opportunities through better agricultural intelligence.",
    examples: [
      "Agricultural finance",
      "Insurance",
      "Credit",
      "Farmer onboarding",
      "Financial inclusion",
      "Risk intelligence",
    ],
    cta: "Discuss Financial Partnerships →",
  },
  {
    title: "Foundations & Philanthropy",
    body: "Support deployments that bring useful agricultural technology to communities that need it most.",
    examples: [
      "Grants",
      "Impact programmes",
      "Rural innovation",
      "Food security",
      "Climate adaptation",
      "Youth employment",
    ],
    cta: "Explore Impact Partnerships →",
  },
  {
    title: "Farmer Organisations & Cooperatives",
    body: "Bring Krawp directly to the farmers and communities you represent.",
    examples: [
      "Cooperative deployments",
      "Farmer onboarding",
      "Training",
      "Digital tools",
      "Community pilots",
      "Farmer feedback",
    ],
    cta: "Bring Krawp to Your Farmers →",
  },
  {
    title: "Technology & Distribution Partners",
    body: "Build the infrastructure and distribution channels that make agricultural technology accessible across Africa.",
    examples: [
      "APIs",
      "Connectivity",
      "Hardware",
      "Cloud infrastructure",
      "Payments",
      "Digital identity",
      "Distribution",
    ],
    cta: "Build With Krawp →",
  },
];

export function PartnershipsWhoWePartnerWith() {
  return (
    <section id="partners" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-3xl text-[2rem] text-forest sm:text-5xl">
            If you work in agriculture,
            <br />
            <span className="editorial">there's a place for you here</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            We don't believe every partnership should look the same. Tell us what you're building,
            who you're serving, and what you're trying to accomplish. We'll figure out where Krawp
            can contribute.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p, i) => (
            <Reveal key={p.title} delay={i * 60} as="article">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-card p-6 shadow-soft sm:p-7">
                <h3 className="text-base font-medium text-forest">{p.title}</h3>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-muted-foreground">{p.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.examples.map((ex) => (
                    <li
                      key={ex}
                      className="rounded-full bg-mist px-3 py-1 text-[0.65rem] text-forest/70"
                    >
                      {ex}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <a
                    href="#apply"
                    className="text-[0.75rem] font-medium text-forest transition-colors hover:text-leaf"
                  >
                    {p.cta}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
