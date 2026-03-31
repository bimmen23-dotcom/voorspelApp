import { formatCredits } from "@/lib/format";
import type { PoolMember, Profile } from "@/lib/domain";

type LeaderboardEntry = PoolMember & {
  profile: Profile;
};

type LeaderboardTableProps = {
  entries: LeaderboardEntry[];
};

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-900/8">
      <table className="min-w-full bg-white">
        <thead className="bg-slate-950 text-left text-xs uppercase tracking-[0.24em] text-slate-300">
          <tr>
            <th className="px-4 py-4">Positie</th>
            <th className="px-4 py-4">Speler</th>
            <th className="px-4 py-4">Rol</th>
            <th className="px-4 py-4">Credits</th>
            <th className="px-4 py-4">Challenge winst</th>
            <th className="px-4 py-4">Geraakte bets</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr
              key={entry.profileId}
              className="border-t border-slate-200 text-sm text-slate-700"
            >
              <td className="px-4 py-4 font-semibold text-slate-950">#{index + 1}</td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 font-semibold text-cyan-700">
                    {entry.profile.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-950">
                      {entry.profile.fullName}
                    </p>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                      {entry.profile.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 capitalize">{entry.role}</td>
              <td className="px-4 py-4 font-semibold text-slate-950">
                {formatCredits(entry.currentCredits)}
              </td>
              <td className="px-4 py-4">
                {formatCredits(entry.challengeCreditsEarned)} / 500
              </td>
              <td className="px-4 py-4">{entry.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
