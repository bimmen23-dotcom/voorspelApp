import { describe, expect, it } from "vitest";
import {
  calculatePayout,
  canRewardChallenge,
  getApprovalThreshold,
  getLeaderboard,
  getRemainingChallengeCredits,
  settleBet,
} from "@/lib/scoring";
import { fixtures, poolMembers } from "@/lib/demo-data";
import type { CreditLedgerEntry } from "@/lib/domain";

describe("scoring utilities", () => {
  it("calculates payouts from stake and multiplier snapshot", () => {
    expect(calculatePayout(125, 1.9)).toBe(238);
  });

  it("requires at least 50 percent of the other pool members for challenge approval", () => {
    expect(getApprovalThreshold(1)).toBe(1);
    expect(getApprovalThreshold(2)).toBe(1);
    expect(getApprovalThreshold(3)).toBe(2);
    expect(getApprovalThreshold(5)).toBe(3);
  });

  it("caps challenge recovery at 500 credits per pool", () => {
    expect(getRemainingChallengeCredits(150)).toBe(350);
    expect(getRemainingChallengeCredits(500)).toBe(0);
    expect(canRewardChallenge(450, 60)).toBe(false);
    expect(canRewardChallenge(450, 50)).toBe(true);
  });

  it("settles 1x2 and exact-score bets independently", () => {
    const fixture = fixtures.find((entry) => entry.id === "fixture-fra-mex");

    if (!fixture) {
      throw new Error("Expected fixture fixture-fra-mex to exist in demo data.");
    }

    const oneXTwo = settleBet(
      {
        id: "b1",
        poolId: "oranje-koorts",
        fixtureId: fixture.id,
        profileId: "user-milan",
        marketType: "1x2",
        selectionCode: "home",
        stake: 100,
        multiplierSnapshot: 1.8,
        status: "open",
      },
      fixture,
    );

    const exactScore = settleBet(
      {
        id: "b2",
        poolId: "oranje-koorts",
        fixtureId: fixture.id,
        profileId: "user-milan",
        marketType: "exact_score",
        selectionCode: "2-1",
        stake: 40,
        multiplierSnapshot: 7.1,
        status: "open",
      },
      fixture,
    );

    expect(oneXTwo.status).toBe("won");
    expect(oneXTwo.payout).toBe(180);
    expect(exactScore.status).toBe("won");
    expect(exactScore.payout).toBe(284);
  });

  it("derives the leaderboard from the ledger instead of stale member state", () => {
    const ledger: CreditLedgerEntry[] = [
      {
        id: "1",
        poolId: "oranje-koorts",
        profileId: "user-milan",
        type: "seed_credits",
        amount: 1000,
        createdAt: "2026-03-31T12:00:00.000Z",
        note: "Seed",
      },
      {
        id: "2",
        poolId: "oranje-koorts",
        profileId: "user-lotte",
        type: "seed_credits",
        amount: 1000,
        createdAt: "2026-03-31T12:00:00.000Z",
        note: "Seed",
      },
      {
        id: "3",
        poolId: "oranje-koorts",
        profileId: "user-lotte",
        type: "bet_payout",
        amount: 120,
        createdAt: "2026-03-31T14:00:00.000Z",
        note: "Win",
      },
    ];

    const board = getLeaderboard(
      poolMembers.filter((entry) => entry.poolId === "oranje-koorts").slice(0, 2),
      ledger,
      "oranje-koorts",
    );

    expect(board[0]?.profileId).toBe("user-lotte");
    expect(board[0]?.currentCredits).toBe(1120);
    expect(board[1]?.currentCredits).toBe(1000);
  });
});
