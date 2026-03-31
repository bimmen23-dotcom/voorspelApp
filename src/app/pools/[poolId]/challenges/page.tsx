import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { ChallengeList } from "@/components/challenge-list";
import { SectionCard } from "@/components/section-card";
import { getPoolBundle, profiles } from "@/lib/demo-data";

type PoolChallengesPageProps = {
  params: Promise<{ poolId: string }>;
};

export default async function PoolChallengesPage({
  params,
}: PoolChallengesPageProps) {
  const { poolId } = await params;
  const bundle = getPoolBundle(poolId);

  if (!bundle) {
    notFound();
  }

  return (
    <AppShell
      title={`${bundle.pool.name} | Challenges`}
      description="Challenges houden spelers in de race als hun credits bijna op zijn. Bewijsupload, 50%-stemming en een harde cap van 500 extra credits voorkomen misbruik."
    >
      <SectionCard
        eyebrow="Comeback systeem"
        title="Beschikbare challenges en open submissions"
        description="De productieversie gebruikt proof uploads in Supabase Storage, stemmen via `challenge_votes` en admin overrides met audit logging."
      >
        <ChallengeList
          templates={bundle.challenges}
          submissions={bundle.challengeSubmissions}
          members={bundle.members}
          profiles={profiles}
        />
      </SectionCard>
    </AppShell>
  );
}
