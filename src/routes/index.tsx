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
import { ClosingSection } from "@/components/krawp/ClosingSection";

const title = "Krawp — Smarter Farming for Better Crop Decisions";
const description =
  "Krawp helps farmers understand crop health, identify potential problems and make better farming decisions from their phone. AI-powered crop scanning, farm assistant, weather insights, and agricultural intelligence for farmers in Nigeria and across Africa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "keywords", content: "farming app, crop health, agricultural technology, AI farming, farmer app Nigeria, crop scanning, farm assistant, weather insights, agricultural intelligence, digital agriculture" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://krawp.com" },
      { property: "og:image", content: "https://krawp.com/thumbnail.png" },
      { property: "og:site_name", content: "Krawp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: "AI-powered farming app helping farmers understand crop health and make better decisions." },
      { name: "twitter:image", content: "https://krawp.com/thumbnail.png" },
    ],
    links: [
      { rel: "canonical", href: "https://krawp.com" },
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
      <Stories />
      <ModernFarming />
      <LocalContext />
      <HowItWorks />
      <Faq />
      <ClosingSection />
    </main>
  );
}