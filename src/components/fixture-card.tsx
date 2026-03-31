import { Badge } from "@/components/badge";
import { formatKickoff, formatMultiplier } from "@/lib/format";
import type { Fixture } from "@/lib/domain";

type FixtureCardProps = {
  fixture: Fixture;
};

const statusTone = {
  upcoming: "accent",
  live: "warning",
  final: "success",
} as const;

const statusLabel = {
  upcoming: "Open",
  live: "Live",
  final: "Afgerond",
} as const;

export function FixtureCard({ fixture }: FixtureCardProps) {
  return (
    <article className="rounded-[24px] border border-slate-900/8 bg-slate-950 p-5 text-white shadow-[0_18px_60px_-24px_rgba(15,23,42,0.8)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone={statusTone[fixture.status]}>{statusLabel[fixture.status]}</Badge>
        <p className="text-sm text-slate-300">{formatKickoff(fixture.kickoffAt)}</p>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold">{fixture.homeTeam}</p>
          <p className="text-sm text-slate-400">{fixture.venue}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
          <p className="text-2xl font-semibold">
            {fixture.score ? `${fixture.score.home} - ${fixture.score.away}` : "vs"}
          </p>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
            Score
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold">{fixture.awayTeam}</p>
          <p className="text-sm text-slate-400">
            {fixture.markets.length} actieve markten
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {fixture.markets.map((market) => (
          <div
            key={market.id}
            className="rounded-[20px] border border-white/10 bg-white/6 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                {market.type === "1x2" ? "1X2 markt" : "Exacte score"}
              </p>
              <p className="text-sm text-slate-400">Max {market.maxStake} credits</p>
            </div>
            <div className="space-y-2">
              {market.options.map((option) => (
                <div
                  key={option.code}
                  className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-3 py-2"
                >
                  <span className="text-sm text-slate-100">{option.label}</span>
                  <span className="text-sm font-semibold text-cyan-300">
                    {formatMultiplier(option.multiplier)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
