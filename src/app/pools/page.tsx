import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { SectionCard } from "@/components/section-card";
import { pools, tournaments } from "@/lib/demo-data";

export default function PoolsPage() {
  return (
    <AppShell
      title="Pools voor vrienden, fanclubs en publieke competities"
      description="Private pools werken met invite codes, publieke pools zijn discoverable. Iedere membership start opnieuw met 1000 credits, zodat competitie altijd lokaal binnen de pool eerlijk blijft."
    >
      <SectionCard
        eyebrow="Pools"
        title="Beschikbare pools"
        description="Dit overzicht simuleert zowel private als publieke joinflows. In productie komen deze records uit Supabase met zichtbaarheid op basis van role en invite."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {pools.map((pool) => {
            const tournament = tournaments.find(
              (entry) => entry.id === pool.tournamentId,
            )!;

            return (
              <article
                key={pool.id}
                className="rounded-[28px] border border-slate-900/8 bg-slate-950 p-6 text-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge tone={pool.visibility === "public" ? "success" : "accent"}>
                        {pool.visibility === "public" ? "Publiek" : "Privé"}
                      </Badge>
                      <Badge>{tournament.name}</Badge>
                    </div>
                    <h2 className="text-2xl font-semibold">{pool.name}</h2>
                    <p className="text-sm leading-6 text-slate-300">
                      {pool.description}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-3 text-right">
                    <p className="text-3xl font-semibold">{pool.memberCount}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Leden
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Invite / join
                    </p>
                    <p className="mt-2 text-lg font-semibold">{pool.inviteCode}</p>
                  </div>
                  <div className="rounded-2xl bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Admin policy
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      {pool.bonusPolicy}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/pools/${pool.id}`}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    Open pool
                  </Link>
                  <Link
                    href={`/pools/${pool.id}/admin`}
                    className="rounded-full border border-white/16 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/8"
                  >
                    Admin view
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </SectionCard>
    </AppShell>
  );
}
