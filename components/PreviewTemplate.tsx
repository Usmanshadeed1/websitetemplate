import type { PreviewLeadData } from "@/lib/leadTypes";
import { ConstructionTemplate } from "./templates/ConstructionTemplate";
import { HomeServicesTemplate } from "./templates/HomeServicesTemplate";
import { RetailTemplate } from "./templates/RetailTemplate";
import { FoodHospitalityTemplate } from "./templates/FoodHospitalityTemplate";
import { ProfessionalServicesTemplate } from "./templates/ProfessionalServicesTemplate";
import { BeautyWellnessTemplate } from "./templates/BeautyWellnessTemplate";
import { GenericTemplate } from "./templates/GenericTemplate";
import { SampleNotice } from "./SampleNotice";

export type { PreviewLeadData } from "@/lib/leadTypes";

// Routes each business to its bespoke template. All 7 buckets now have one —
// GenericTemplate also serves as the ultimate fallback for any unexpected
// bucket value.
function TemplateForBucket({ lead }: { lead: PreviewLeadData }) {
  if (lead.bucket === "construction") {
    return <ConstructionTemplate lead={lead} />;
  }
  if (lead.bucket === "home-services") {
    return <HomeServicesTemplate lead={lead} />;
  }
  if (lead.bucket === "retail") {
    return <RetailTemplate lead={lead} />;
  }
  if (lead.bucket === "food-hospitality") {
    return <FoodHospitalityTemplate lead={lead} />;
  }
  if (lead.bucket === "professional-services") {
    return <ProfessionalServicesTemplate lead={lead} />;
  }
  if (lead.bucket === "beauty-wellness") {
    return <BeautyWellnessTemplate lead={lead} />;
  }
  return <GenericTemplate lead={lead} />;
}

// Every preview site — every template, old links and new — ends with the
// "sample only" notice.
export function PreviewTemplate({ lead }: { lead: PreviewLeadData }) {
  return (
    <>
      <TemplateForBucket lead={lead} />
      <SampleNotice businessName={lead.title} />
    </>
  );
}
