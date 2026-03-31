import { Badge } from "@/components/badge";
import { formatShortDate } from "@/lib/format";
import type {
  AdminAuditEntry,
  ChallengeTemplate,
  Fixture,
  Pool,
  PoolMember,
} from "@/lib/domain";

type AdminPanelProps = {
  pool: Pool;
  members: PoolMember[];
  challenges: ChallengeTemplate[];
  fixtures: Fixture[];
  audit: AdminAuditEntry[];
};

export function AdminPanel({
  pool,
  members,
  challenges,
  fixtures,
  audit,
}: AdminPanelProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-4">
        <article className="rounded-[24px] border border-slate-900/8 bg-slate-950 p-5 text-white">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-semibold">Poolconfiguratie</p>
            <Badge tone="accent">{pool.visibility}</Badge>
          </div>
          <dl className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-4">
              <dt>Invite code</dt>
              <dd className="font-semibold text-white">{pool.inviteCode}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Leden</dt>
              <dd className="font-semibold text-white">{members.length}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Bonusbeleid</dt>
              <dd className="max-w-56 text-right text-slate-200">{pool.bonusPolicy}</dd>
            </div>
          </dl>
        </article>
        <article className="rounded-[24px] border border-slate-900/8 bg-white p-5">
          <p className="text-lg font-semibold text-slate-950">Admin-acties</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Credits corrigeren",
              "Challenge rewards aanpassen",
              "Fixture settlement overriden",
              "Team boosts publiceren",
            ].map((action) => (
              <div key={action} className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-700">
                {action}
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-[24px] border border-slate-900/8 bg-white p-5">
          <p className="text-lg font-semibold text-slate-950">Beschikbare challenge templates</p>
          <div className="mt-4 space-y-3">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="rounded-2xl bg-slate-100 p-4">
                <p className="font-semibold text-slate-950">{challenge.title}</p>
                <p className="mt-1 text-sm text-slate-600">{challenge.description}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
      <div className="space-y-4">
        <article className="rounded-[24px] border border-slate-900/8 bg-white p-5">
          <p className="text-lg font-semibold text-slate-950">Settlement wachtrij</p>
          <div className="mt-4 space-y-3">
            {fixtures.map((fixture) => (
              <div
                key={fixture.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-100 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-950">
                    {fixture.homeTeam} vs {fixture.awayTeam}
                  </p>
                  <p className="text-sm text-slate-600">{fixture.status}</p>
                </div>
                <Badge tone={fixture.status === "final" ? "success" : "warning"}>
                  {fixture.status === "final" ? "Kan settlen" : "Open / live"}
                </Badge>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-[24px] border border-slate-900/8 bg-white p-5">
          <p className="text-lg font-semibold text-slate-950">Audit log</p>
          <div className="mt-4 space-y-3">
            {audit.map((entry) => (
              <div key={entry.id} className="rounded-2xl bg-slate-100 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-slate-950">{entry.action}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    {formatShortDate(entry.createdAt)}
                  </p>
                </div>
                <p className="mt-2 text-sm text-slate-600">{entry.details}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
