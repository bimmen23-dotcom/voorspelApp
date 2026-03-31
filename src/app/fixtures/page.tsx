import { AppShell } from "@/components/app-shell";
import { FixtureCard } from "@/components/fixture-card";
import { SectionCard } from "@/components/section-card";
import { fixtures } from "@/lib/demo-data";

export default function FixturesPage() {
  return (
    <AppShell
      title="Wedstrijden, markten en settlementstatus"
      description="Deze view laat zien hoe het fixtures-overzicht eruitziet zodra schema en resultaten uit een externe voetbal-API binnenkomen."
    >
      <SectionCard
        eyebrow="Fixtures"
        title="Speeldag overzicht"
        description="In de uiteindelijke integratie haalt `sync_fixtures` de schema's op, `lock_markets` sluit inzetten op kickoff en `settle_fixture` verwerkt de uitslag."
      >
        <div className="grid gap-4 xl:grid-cols-2">
          {fixtures.map((fixture) => (
            <FixtureCard key={fixture.id} fixture={fixture} />
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
