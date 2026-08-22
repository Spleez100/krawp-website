import { useState } from "react";
import { Reveal } from "../Reveal";

const orgTypes = [
  "NGO / Nonprofit",
  "Government",
  "Development Organisation",
  "Foundation",
  "Research Institution",
  "University",
  "Agribusiness",
  "Financial Institution",
  "Farmer Organisation / Cooperative",
  "Technology Company",
  "Telecommunications",
  "Investor",
  "Other",
];

const interests = [
  "Reaching farmers",
  "Deploying Krawp",
  "Research",
  "Technology integration",
  "Agricultural programmes",
  "Distribution",
  "Funding / Grants",
  "Data / Knowledge collaboration",
  "Commercial partnership",
  "Other",
];

export function PartnershipsApplication() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest],
    );
  };

  return (
    <section id="apply" className="bg-mist px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="rounded-[2rem] bg-card p-6 shadow-lift sm:p-10 lg:p-14">
            <h2 className="display text-[1.8rem] text-forest sm:text-4xl">
              Let's explore what we can
              <br />
              <span className="editorial">build together</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              You don't need a fully formed partnership proposal. Tell us about your organisation,
              the farmers or communities you work with, and what you're hoping to accomplish. We'll
              explore where Krawp could contribute.
            </p>

            <form
              className="mt-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const interests = selectedInterests.join(", ");
                const body = [
                  `Name: ${fd.get("name")}`,
                  `Email: ${fd.get("email")}`,
                  `Organisation: ${fd.get("organisation")}`,
                  `Organisation Type: ${fd.get("orgType")}`,
                  `Country / Region: ${fd.get("country") || "N/A"}`,
                  `Potential Reach: ${fd.get("reach") || "N/A"}`,
                  `Interests: ${interests || "N/A"}`,
                  `Website: ${fd.get("website") || "N/A"}`,
                  "",
                  `${fd.get("message")}`,
                ].join("\n");
                const subject = encodeURIComponent(`Partnership Enquiry — ${fd.get("organisation")}`);
                const bodyEncoded = encodeURIComponent(body);
                const link = document.createElement("a");
                link.href = `mailto:partnerships@krawp.com?subject=${subject}&body=${bodyEncoded}`;
                link.click();
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-[0.75rem] text-forest">
                    Full name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-[0.75rem] text-forest">
                    Work email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="organisation" className="mb-1.5 block text-[0.75rem] text-forest">
                    Organisation *
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    required
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf"
                  />
                </div>
                <div>
                  <label htmlFor="orgType" className="mb-1.5 block text-[0.75rem] text-forest">
                    Organisation type *
                  </label>
                  <select
                    id="orgType"
                    name="orgType"
                    required
                    className="w-full appearance-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf"
                  >
                    <option value="">Select...</option>
                    {orgTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="country" className="mb-1.5 block text-[0.75rem] text-forest">
                    Country / Region
                  </label>
                  <input
                    id="country"
                    name="country"
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf"
                  />
                </div>
                <div>
                  <label htmlFor="reach" className="mb-1.5 block text-[0.75rem] text-forest">
                    Potential reach (optional)
                  </label>
                  <input
                    id="reach"
                    name="reach"
                    placeholder="e.g. 5,000 farmers"
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[0.75rem] text-forest">
                  What are you interested in?
                </label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`rounded-full border px-3.5 py-1.5 text-[0.7rem] transition-colors ${
                        selectedInterests.includes(interest)
                          ? "border-forest bg-forest text-primary-foreground"
                          : "border-border bg-surface text-muted-foreground hover:border-forest/30"
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="website" className="mb-1.5 block text-[0.75rem] text-forest">
                  Organisation website
                </label>
                <input
                  id="website"
                  name="website"
                  type="url"
                  placeholder="https://"
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-[0.75rem] text-forest">
                  Tell us what you're working on *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us about your organisation, who you serve, what you're trying to achieve, and how you think we could work together."
                  className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-leaf placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-lime px-8 py-3.5 text-[0.8rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5 sm:w-auto"
                >
                  Start the Conversation →
                </button>
                <p className="mt-3 text-[0.7rem] text-muted-foreground">
                  We review every partnership enquiry individually.
                </p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
