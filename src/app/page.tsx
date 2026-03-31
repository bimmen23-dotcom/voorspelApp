import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { FixtureCard } from "@/components/fixture-card";
import { LeaderboardTable } from "@/components/leaderboard-table";
import { SectionCard } from "@/components/section-card";
import { currentUserId, fixtures, getPoolLeaderboard, getProfile } from "@/lib/demo-data";
import { formatCredits } from "@/lib/format";

const featuredPoolId = "oranje-koorts";

export default function Home() {
  const leaderboard = getPoolLeaderboard(featuredPoolId);
  const currentUser = getProfile(currentUserId)!;
  const upcomingFixtures = fixtures.slice(0, 2);

  return (
    <AppShell
      title="WK poules, side-bets en comeback-challenges in een social-first voorspelapp"
      description="Deze implementatie laat de volledige v1-structuur zien: auth-ready onboarding, pools, match odds/multipliers, leaderboard, challenge voting, admin tooling en Supabase schema's om het echte product op door te bouwen."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          eyebrow="Command center"
          title={`Welkom terug, ${currentUser.fullName.split(" ")[0]}`}
          description="Vandaag draait alles om speeldag 2. Je credits zijn pool-lokaal, je open bets zijn vergrendeld op kickoff, en je challenge-cap bewaakt dat niemand het leaderboard grindt via only challenges."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] bg-slate-950 p-5 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Huidige positie
              </p>
              <p className="mt-3 text-4xl font-semibold">#2</p>
              <p className="mt-2 text-sm text-slate-300">
                160 credits achter de leider in Oranje Koorts
              </p>
            </div>
            <div className="rounded-[24px] bg-cyan-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-700">
                Open exposure
              </p>
              <p className="mt-3 text-4xl font-semibold text-slate-950">
                {formatCredits(180)}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Credits live in open bets op Nederland en een 2-1 side-bet
              </p>
            </div>
            <div className="rounded-[24px] bg-amber-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-700">
                Challenge buffer
              </p>
              <p className="mt-3 text-4xl font-semibold text-slate-950">
                {formatCredits(350)}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Nog terug te verdienen tot aan de poolcap van 500
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/pools/oranje-koorts"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Open pool dashboard
            </Link>
            <Link
              href="/onboarding"
              className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              Bekijk auth & setup
            </Link>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Implementatiestatus"
          title="Wat deze v1 al afdekt"
          description="De UI draait nu in demo-modus, maar de codebasis is ingericht om echte Supabase data, API-sync en settlement-jobs aan te sluiten."
        >
          <div className="space-y-3">
            {[
              "Supabase schema met pool-lokale credits, ledger en RLS-ready tabellen",
              "Edge function stubs voor fixtures sync, marktlock en settlement",
              "Navigeerbare schermen voor onboarding, pools, fixtures, challenges en admin",
              "Pure scoring utilities met tests voor payout, challenge cap en leaderboard",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-100 p-4">
                <Badge tone="success">Ready</Badge>
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        eyebrow="Vandaag"
        title="Wedstrijden en markten"
        description="Elke fixture heeft centrale multipliers voor 1X2 en optionele exacte-score markten. In v2 kunnen deze snapshots vervangen worden door bookmaker-odds zonder de settlementlogica te breken."
      >
        <div className="grid gap-4 xl:grid-cols-2">
          {upcomingFixtures.map((fixture) => (
            <FixtureCard key={fixture.id} fixture={fixture} />
          ))}
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Leaderboard"
        title="Stand in Oranje Koorts"
        description="De ranglijst wordt uit de credit ledger berekend en niet uit losse UI-status, zodat stakes, payouts, challenge rewards en admin correcties allemaal consistent meetellen."
      >
        <LeaderboardTable entries={leaderboard} />
      </SectionCard>
    </AppShell>
  );
}
