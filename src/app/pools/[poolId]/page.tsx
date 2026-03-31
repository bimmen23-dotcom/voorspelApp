import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { FixtureCard } from "@/components/fixture-card";
import { LeaderboardTable } from "@/components/leaderboard-table";
import { SectionCard } from "@/components/section-card";
import {
  currentUserId,
  getPoolBundle,
  getPoolLeaderboard,
  getProfile,
} from "@/lib/demo-data";
import { formatCredits, formatMultiplier } from "@/lib/format";
import { getSelectionLabel } from "@/lib/scoring";

type PoolPageProps = {
  params: Promise<{ poolId: string }>;
};

export default async function PoolDetailPage({ params }: PoolPageProps) {
  const { poolId } = await params;
  const bundle = getPoolBundle(poolId);

  if (!bundle) {
    notFound();
  }

  const leaderboard = getPoolLeaderboard(poolId);
  const currentUser = getProfile(currentUserId)!;
  const openBets = bundle.bets.filter((bet) => bet.profileId === currentUserId);

  return (
    <AppShell
      title={bundle.pool.name}
      description={`${bundle.tournament.name} ${bundle.tournament.season} | ${bundle.tournament.phase}. Deze pool combineert wedstrijdinzetten met challenge recovery, zodat iedereen competitief blijft tot het eind.`}
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          eyebrow="Mijn poolstatus"
          title={`${currentUser.fullName.split(" ")[0]} speelt vanuit positie #2`}
          description="Je saldo wordt afgeleid uit de ledger. Open bets zijn al van je credits af, challenge rewards gaan pas live na voldoende stemmen of een admin override."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] bg-slate-950 p-5 text-white">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Huidige credits
              </p>
              <p className="mt-3 text-4xl font-semibold">
                {formatCredits(
                  leaderboard.find((entry) => entry.profileId === currentUserId)
                    ?.currentCredits ?? 0,
                )}
              </p>
            </div>
            <div className="rounded-[24px] bg-cyan-50 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-cyan-700">
                Open bets
              </p>
              <p className="mt-3 text-4xl font-semibold text-slate-950">
                {openBets.filter((bet) => bet.status === "open").length}
              </p>
            </div>
            <div className="rounded-[24px] bg-amber-50 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-amber-700">
                Challenge cap gebruikt
              </p>
              <p className="mt-3 text-4xl font-semibold text-slate-950">150/500</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/pools/${poolId}/challenges`}
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
            >
              Open challenges
            </Link>
            <Link
              href={`/pools/${poolId}/admin`}
              className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
            >
              Admin dashboard
            </Link>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Poolregels"
          title="Hoe deze pool draait"
          description="De admin bewaakt eerlijke gameplay. Elke markt bewaart zijn multiplier-snapshot, zodat settlement historisch klopt als boosts of odds later veranderen."
        >
          <div className="space-y-3">
            {[
              "Iedereen start met 1000 credits in deze pool.",
              "1X2 is de hoofdmarkt; exacte score is een optionele side-bet.",
              "Challenge rewards tellen maximaal tot 500 credits per speler.",
              "Publieke en private pools delen dezelfde settlement engine.",
            ].map((rule) => (
              <div key={rule} className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-700">
                {rule}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        eyebrow="Open bets"
        title="Mijn actieve voorspellingen"
        description="In productie worden deze records direct uit `bets` geladen. Elke regel bewaart stake, markt, keuze en multiplier-snapshot."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {openBets.map((bet) => {
            const fixture = bundle.fixtures.find((entry) => entry.id === bet.fixtureId);

            return (
              <article
                key={bet.id}
                className="rounded-[24px] border border-slate-900/8 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-slate-950">
                      {fixture?.homeTeam} vs {fixture?.awayTeam}
                    </p>
                    <p className="text-sm text-slate-600">
                      {bet.marketType === "1x2" ? "Hoofdmarkt" : "Side-bet exacte score"}
                    </p>
                  </div>
                  <Badge tone={bet.status === "open" ? "accent" : "success"}>
                    {bet.status}
                  </Badge>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Keuze
                    </p>
                    <p className="mt-2 font-semibold text-slate-950">
                      {getSelectionLabel(bet.marketType, bet.selectionCode)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Stake
                    </p>
                    <p className="mt-2 font-semibold text-slate-950">
                      {formatCredits(bet.stake)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Multiplier
                    </p>
                    <p className="mt-2 font-semibold text-slate-950">
                      {formatMultiplier(bet.multiplierSnapshot)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Speeldag"
        title="Actieve en recente fixtures"
        description="Fixtures worden in v1 uit een voetbaldata-API gesynchroniseerd. De UI is al voorbereid op live, upcoming en final states."
      >
        <div className="grid gap-4 xl:grid-cols-2">
          {bundle.fixtures.map((fixture) => (
            <FixtureCard key={fixture.id} fixture={fixture} />
          ))}
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Stand"
        title="Leaderboard"
        description="De ranking komt uit ledger-berekening. Daardoor tellen seed credits, stakes, payouts en challenge rewards altijd uniform mee."
      >
        <LeaderboardTable entries={leaderboard} />
      </SectionCard>
    </AppShell>
  );
}
