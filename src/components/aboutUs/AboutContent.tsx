import CompanyOverview from "./CompanyOverview";
import CEOMessage from "./CEOMessage";
import CompanyHistory from "./CompanyHistory";
import VisionValues from "./VisionValues";

export default function AboutContent() {
  return (
    <div className="space-y-9">
      <CompanyOverview />

      <CEOMessage />

      <CompanyHistory />

      <VisionValues />
    </div>
  );
}
