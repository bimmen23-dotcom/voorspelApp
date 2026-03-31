import { notFound } from "next/navigation";
import { AdminPanel } from "@/components/admin-panel";
import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/section-card";
import { getPoolBundle } from "@/lib/demo-data";

type PoolAdminPageProps = {
  params: Promise<{ poolId: string }>;
};

export default async function PoolAdminPage({ params }: PoolAdminPageProps) {
  const { poolId } = await params;
  const bundle = getPoolBundle(poolId);

  if (!bundle) {
    notFound();
  }

  return (
    <AppShell
      title={`${bundle.pool.name} | Admin`}
      description="De pool-admin heeft volledige controle over credits, challenge goedkeuringen, boosts en settlement overrides. Alle uitzonderingen moeten via audit logging herleidbaar blijven."
    >
      <SectionCard
        eyebrow="Control tower"
        title="Beheerinstellingen"
        description="Dit admin-scherm visualiseert de verantwoordelijkheden die straks via Supabase policies en server actions beveiligd worden."
      >
        <AdminPanel
          pool={bundle.pool}
          members={bundle.members}
          challenges={bundle.challenges}
          fixtures={bundle.fixtures}
          audit={bundle.adminAudit}
        />
      </SectionCard>
    </AppShell>
  );
}
