import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/krawp/Hero";
import { Intro } from "@/components/krawp/Intro";
import { Solutions } from "@/components/krawp/Solutions";
import { Experience } from "@/components/krawp/Experience";
import { Impact } from "@/components/krawp/Impact";
import { Assistant } from "@/components/krawp/Assistant";
import { Stories } from "@/components/krawp/Stories";
import { ModernFarming } from "@/components/krawp/ModernFarming";
import { LocalContext } from "@/components/krawp/LocalContext";
import { HowItWorks } from "@/components/krawp/HowItWorks";
import { Faq } from "@/components/krawp/Faq";
import { Privacy } from "@/components/krawp/Privacy";
import { Terms } from "@/components/krawp/Terms";
import { ClosingSection } from "@/components/krawp/ClosingSection";

const title = "Krawp — Smarter Farming for Better Crop Decisions";
const description =
  "Krawp helps farmers understand crop health, identify potential problems and make better farming decisions from their phone.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <Intro />
      <Solutions />
      <Experience />
      <Impact />
      <Assistant />
      <Privacy />
      <Terms />
      <Stories />
      <ModernFarming />
      <LocalContext />
      <HowItWorks />
      <Faq />
      <ClosingSection />
    </main>
  );
}
