import { Badge } from "@/components/badge";
import { formatCredits, formatShortDate } from "@/lib/format";
import {
  type ChallengeSubmission,
  type ChallengeTemplate,
  type PoolMember,
  type Profile,
} from "@/lib/domain";
import { getChallengeVoteSummary, getRemainingChallengeCredits } from "@/lib/scoring";

type ChallengeListProps = {
  templates: ChallengeTemplate[];
  submissions: ChallengeSubmission[];
  members: PoolMember[];
  profiles: Profile[];
};

export function ChallengeList({
  templates,
  submissions,
  members,
  profiles,
}: ChallengeListProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_1.4fr]">
      <div className="space-y-4">
        {templates.map((template) => (
          <article
            key={template.id}
            className="rounded-[24px] border border-slate-900/8 bg-slate-950 p-5 text-white"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-lg font-semibold">{template.title}</p>
                <p className="text-sm leading-6 text-slate-300">
                  {template.description}
                </p>
              </div>
              <Badge tone="accent">
                {formatCredits(template.rewardCredits)} credits
              </Badge>
            </div>
          </article>
        ))}
      </div>
      <div className="space-y-4">
        {submissions.map((submission) => {
          const profile = profiles.find((entry) => entry.id === submission.profileId)!;
          const voteSummary = getChallengeVoteSummary(submission, members.length);
          const member = members.find(
            (entry) => entry.profileId === submission.profileId,
          )!;

          return (
            <article
              key={submission.id}
              className="rounded-[24px] border border-slate-900/8 bg-white p-5 shadow-[0_18px_60px_-28px_rgba(15,23,42,0.3)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-slate-950">
                    {submission.title}
                  </p>
                  <p className="text-sm text-slate-600">
                    {profile.fullName} | {formatShortDate(submission.submittedAt)} |{" "}
                    {submission.proofLabel}
                  </p>
                </div>
                <Badge tone={submission.status === "approved" ? "success" : "warning"}>
                  {submission.status === "approved" ? "Goedgekeurd" : "Wacht op stemmen"}
                </Badge>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-100 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Stemmen
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">
                    {voteSummary.approvals}/{voteSummary.requiredApprovals}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Reward
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">
                    {formatCredits(submission.rewardCredits)}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Nog mogelijk
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">
                    {formatCredits(
                      getRemainingChallengeCredits(member.challengeCreditsEarned),
                    )}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
