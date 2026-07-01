import { CompetitorScannerForm } from "@/components/competitor-scanner-form";
import { PageHeader } from "@/components/page-header";

export default function CompetitorScannerPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Competitor Scanner"
        title="Wettbewerb erkennen, Luecken erklaeren"
        description="Scanne Wettbewerber mit Preisen, Zielgruppe, Staerken, Schwaechen, Marktposition und konkretem Opportunity Gap."
      />
      <CompetitorScannerForm />
    </div>
  );
}
