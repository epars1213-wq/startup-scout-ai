import { PageHeader } from "@/components/page-header";
import { PainPointScannerForm } from "@/components/pain-point-scanner-form";

export default function PainPointScannerPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Pain Point Scanner"
        title="Beschwerden in Opportunity-Cluster verwandeln"
        description="Gib Nische, Zielgruppe, Problembereich und Sprache ein. Die App verdichtet oeffentliche Marktsignale und kuratierte Research-Datasets zu einer priorisierten Opportunity-Analyse."
      />
      <PainPointScannerForm />
    </div>
  );
}
