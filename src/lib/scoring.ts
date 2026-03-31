import {
  type Bet,
  type ChallengeSubmission,
  type CreditLedgerEntry,
  type Fixture,
  type MarketType,
  type PoolMember,
} from "@/lib/domain";

export const STARTING_CREDITS = 1_000;
export const MAX_CHALLENGE_CREDITS = 500;

export function calculatePayout(stake: number, multiplier: number) {
  return Math.round(stake * multiplier);
}

export function getApprovalThreshold(otherMemberCount: number) {
  if (otherMemberCount <= 0) {
    return 0;
  }

  return Math.ceil(otherMemberCount / 2);
}

export function getRemainingChallengeCredits(earned: number) {
  return Math.max(MAX_CHALLENGE_CREDITS - earned, 0);
}

export function canRewardChallenge(earned: number, requestedReward: number) {
  return requestedReward <= getRemainingChallengeCredits(earned);
}

export function getMemberBalance(
  entries: CreditLedgerEntry[],
  profileId: string,
  poolId: string,
) {
  return entries
    .filter((entry) => entry.profileId === profileId && entry.poolId === poolId)
    .reduce((total, entry) => total + entry.amount, 0);
}

export function getLeaderboard(
  members: PoolMember[],
  ledger: CreditLedgerEntry[],
  poolId: string,
) {
  return members
    .map((member) => ({
      ...member,
      currentCredits: getMemberBalance(ledger, member.profileId, poolId),
    }))
    .sort((left, right) => right.currentCredits - left.currentCredits);
}

function getThreeWayResultCode(score: Fixture["score"]) {
  if (!score) {
    return null;
  }

  if (score.home > score.away) {
    return "home";
  }

  if (score.home < score.away) {
    return "away";
  }

  return "draw";
}

function getExactScoreCode(score: Fixture["score"]) {
  if (!score) {
    return null;
  }

  return `${score.home}-${score.away}`;
}

export function settleBet(bet: Bet, fixture: Fixture): Bet {
  if (fixture.status !== "final" || !fixture.score) {
    return bet;
  }

  const resultCode =
    bet.marketType === "1x2"
      ? getThreeWayResultCode(fixture.score)
      : getExactScoreCode(fixture.score);

  const didWin = resultCode === bet.selectionCode;

  return {
    ...bet,
    status: didWin ? "won" : "lost",
    payout: didWin ? calculatePayout(bet.stake, bet.multiplierSnapshot) : 0,
  };
}

export function getSelectionLabel(
  marketType: MarketType,
  selectionCode: string,
): string {
  if (marketType === "exact_score") {
    return selectionCode;
  }

  if (selectionCode === "home") {
    return "Thuis wint";
  }

  if (selectionCode === "away") {
    return "Uit wint";
  }

  return "Gelijk";
}

export function getChallengeVoteSummary(
  submission: ChallengeSubmission,
  memberCount: number,
) {
  const otherMembers = Math.max(memberCount - 1, 0);
  const requiredApprovals = getApprovalThreshold(otherMembers);
  const approvals = submission.votes.filter((vote) => vote.approved).length;

  return {
    approvals,
    otherMembers,
    requiredApprovals,
    isApproved: approvals >= requiredApprovals,
  };
}
