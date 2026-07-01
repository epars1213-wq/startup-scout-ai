import { PageHeader } from "@/components/page-header";
import { OpportunityCard } from "@/components/opportunity-card";
import { getOpportunities } from "@/lib/opportunities";

type SearchParams = {
  industry?: string;
  customerType?: string;
  model?: string;
  country?: string;
  difficulty?: string;
  competition?: string;
};

export default function OpportunitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const items = getOpportunities().filter((opportunity) => {
    if (searchParams.industry && !opportunity.industry.toLowerCase().includes(searchParams.industry.toLowerCase())) return false;
    if (searchParams.customerType && opportunity.customerType !== searchParams.customerType) return false;
    if (searchParams.model && opportunity.model !== searchParams.model) return false;
    if (searchParams.country && !opportunity.country.toLowerCase().includes(searchParams.country.toLowerCase())) return false;
    if (searchParams.difficulty && opportunity.technicalDifficulty !== searchParams.difficulty) return false;
    if (searchParams.competition && opportunity.competitionLevel !== searchParams.competition) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        eyebrow="Opportunity Explorer"
        title="Gefilterte Chancen statt Ideenliste"
        description="Suche nach Industrie, Kundentyp, Modell, Land, Budget, technischer Schwierigkeit, Monetarisierung und Wettbewerb. Jeder Treffer zeigt Score und Begruendung."
      />

      <form className="premium-card mb-6 grid gap-3 p-4 md:grid-cols-3 lg:grid-cols-6">
        <input name="industry" placeholder="Industrie" defaultValue={searchParams.industry} className="premium-input mt-0" />
        <select name="customerType" defaultValue={searchParams.customerType ?? ""} className="premium-input mt-0">
          <option value="">B2B/B2C</option>
          <option value="B2B">B2B</option>
          <option value="B2C">B2C</option>
          <option value="B2B2C">B2B2C</option>
        </select>
        <select name="model" defaultValue={searchParams.model ?? ""} className="premium-input mt-0">
          <option value="">Modell</option>
          <option value="SaaS">SaaS</option>
          <option value="Marketplace">Marketplace</option>
          <option value="App">App</option>
          <option value="E-Commerce">E-Commerce</option>
          <option value="Service">Service</option>
        </select>
        <input name="country" placeholder="Land" defaultValue={searchParams.country} className="premium-input mt-0" />
        <select name="difficulty" defaultValue={searchParams.difficulty ?? ""} className="premium-input mt-0">
          <option value="">Technik</option>
          <option value="niedrig">niedrig</option>
          <option value="mittel">mittel</option>
          <option value="hoch">hoch</option>
        </select>
        <select name="competition" defaultValue={searchParams.competition ?? ""} className="premium-input mt-0">
          <option value="">Wettbewerb</option>
          <option value="niedrig">niedrig</option>
          <option value="mittel">mittel</option>
          <option value="hoch">hoch</option>
        </select>
        <button className="premium-button md:col-span-3 lg:col-span-6">Filter anwenden</button>
      </form>

      <div className="grid gap-5">
        {items.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} />
        ))}
      </div>
    </div>
  );
}
