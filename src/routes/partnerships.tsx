import { createFileRoute } from "@tanstack/react-router";
import { PartnershipsHero } from "@/components/krawp/partnerships/PartnershipsHero";
import { PartnershipsBigIdea } from "@/components/krawp/partnerships/PartnershipsBigIdea";
import { PartnershipsWhoWePartnerWith } from "@/components/krawp/partnerships/PartnershipsWhoWePartnerWith";
import { PartnershipsMakeItPersonal } from "@/components/krawp/partnerships/PartnershipsMakeItPersonal";
import { PartnershipsHowItWorks } from "@/components/krawp/partnerships/PartnershipsHowItWorks";
import { PartnershipsModels } from "@/components/krawp/partnerships/PartnershipsModels";
import { PartnershipsWhatEachSideBrings } from "@/components/krawp/partnerships/PartnershipsWhatEachSideBrings";
import { PartnershipsImpact } from "@/components/krawp/partnerships/PartnershipsImpact";
import { PartnershipsStories } from "@/components/krawp/partnerships/PartnershipsStories";
import { PartnershipsApplication } from "@/components/krawp/partnerships/PartnershipsApplication";
import { PartnershipsFAQ } from "@/components/krawp/partnerships/PartnershipsFAQ";
import { PartnershipsFinalCTA } from "@/components/krawp/partnerships/PartnershipsFinalCTA";
import { PartnershipsFooter } from "@/components/krawp/partnerships/PartnershipsFooter";

const title = "Partnerships — Krawp | Building the Future of Agriculture Together";
const description =
  "Partner with Krawp to bring agricultural technology to more farmers. We work with NGOs, governments, research institutions, agribusinesses, foundations, and technology companies.";

export const Route = createFileRoute("/partnerships")({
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
      <PartnershipsStories />
      <PartnershipsApplication />
      <PartnershipsFAQ />
      <PartnershipsFinalCTA />
      <PartnershipsFooter />
    </main>
  );
}
