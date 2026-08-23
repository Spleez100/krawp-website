import { createFileRoute } from "@tanstack/react-router";
import { PartnershipsHero } from "@/components/krawp/partnerships/PartnershipsHero";
import { PartnershipsBigIdea } from "@/components/krawp/partnerships/PartnershipsBigIdea";
import { PartnershipsWhoWePartnerWith } from "@/components/krawp/partnerships/PartnershipsWhoWePartnerWith";
import { PartnershipsMakeItPersonal } from "@/components/krawp/partnerships/PartnershipsMakeItPersonal";
import { PartnershipsHowItWorks } from "@/components/krawp/partnerships/PartnershipsHowItWorks";
import { PartnershipsModels } from "@/components/krawp/partnerships/PartnershipsModels";
import { PartnershipsWhatEachSideBrings } from "@/components/krawp/partnerships/PartnershipsWhatEachSideBrings";
import { PartnershipsImpact } from "@/components/krawp/partnerships/PartnershipsImpact";
import { PartnershipsApplication } from "@/components/krawp/partnerships/PartnershipsApplication";
import { PartnershipsFAQ } from "@/components/krawp/partnerships/PartnershipsFAQ";
import { PartnershipsFinalCTA } from "@/components/krawp/partnerships/PartnershipsFinalCTA";
import { PartnershipsFooter } from "@/components/krawp/partnerships/PartnershipsFooter";

const title = "Partnerships — Krawp | Building the Future of Agriculture Together";
const description =
  "Partner with Krawp to bring agricultural technology to more farmers. We work with NGOs, governments, research institutions, agribusinesses, foundations, and technology companies across Africa.";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "keywords", content: "agricultural partnerships, NGO partnerships, government agriculture, research partnerships, agribusiness, farmer cooperatives, agricultural technology partnerships, digital agriculture Nigeria" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://krawp.com/partnerships" },
      { property: "og:image", content: "https://krawp.com/thumbnail.png" },
      { property: "og:site_name", content: "Krawp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: "Partner with Krawp to bring agricultural technology to more farmers across Africa." },
      { name: "twitter:image", content: "https://krawp.com/thumbnail.png" },
    ],
    links: [
      { rel: "canonical", href: "https://krawp.com/partnerships" },
    ],
  }),
  component: Partnerships,
});

function Partnerships() {
  return (
    <main>
      <PartnershipsHero />
      <PartnershipsBigIdea />
      <PartnershipsWhoWePartnerWith />
      <PartnershipsMakeItPersonal />
      <PartnershipsHowItWorks />
      <PartnershipsModels />
      <PartnershipsWhatEachSideBrings />
      <PartnershipsImpact />
      <PartnershipsApplication />
      <PartnershipsFAQ />
      <PartnershipsFinalCTA />
      <PartnershipsFooter />
    </main>
  );
}
